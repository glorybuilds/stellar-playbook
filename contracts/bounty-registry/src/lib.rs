//! Stellar Commons — Bounty Registry contract.
//!
//! Any Stellar asset (a Stellar Asset Contract, including native XLM) can fund
//! a bounty. The reward is escrowed in this contract when the bounty is
//! created, a hunter claims it with their own signature, the owner approves
//! the work, and the contract pays the hunter. The owner can cancel an open
//! bounty and get the reward back. No backend holds the funds.

#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short, token::TokenClient, Address, Env, Symbol,
};

const DAY_IN_LEDGERS: u32 = 17_280;
const LIFETIME: u32 = 30 * DAY_IN_LEDGERS;

pub const STATUS_OPEN: u32 = 0;
pub const STATUS_CLAIMED: u32 = 1;
pub const STATUS_PAID: u32 = 2;
pub const STATUS_CANCELLED: u32 = 3;

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Bounty {
    pub id: u64,
    pub owner: Address,
    pub title: Symbol,
    pub reward: i128,
    pub token: Address,
    pub hunter: Option<Address>,
    pub status: u32,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    NextId,
    Bounty(u64),
}

#[contract]
pub struct BountyRegistry;

#[contractimpl]
impl BountyRegistry {
    /// Create a bounty and escrow `reward` units of `token` from `owner`.
    pub fn create_bounty(
        env: Env,
        owner: Address,
        title: Symbol,
        reward: i128,
        token: Address,
    ) -> u64 {
        owner.require_auth();
        if reward <= 0 {
            panic!("reward must be positive");
        }

        let id: u64 = env.storage().instance().get(&DataKey::NextId).unwrap_or(1);
        let this = env.current_contract_address();
        TokenClient::new(&env, &token).transfer(&owner, &this, &reward);

        let bounty = Bounty {
            id,
            owner: owner.clone(),
            title: title.clone(),
            reward,
            token: token.clone(),
            hunter: None,
            status: STATUS_OPEN,
        };
        let key = DataKey::Bounty(id);
        env.storage().persistent().set(&key, &bounty);
        env.storage()
            .persistent()
            .extend_ttl(&key, DAY_IN_LEDGERS, LIFETIME);
        env.storage().instance().set(&DataKey::NextId, &(id + 1));

        env.events()
            .publish((symbol_short!("created"), owner), (id, title, reward, token));
        id
    }

    /// Claim an open bounty. `hunter` must sign.
    pub fn claim_bounty(env: Env, bounty_id: u64, hunter: Address) {
        hunter.require_auth();
        let key = DataKey::Bounty(bounty_id);
        let mut bounty: Bounty = env
            .storage()
            .persistent()
            .get(&key)
            .expect("bounty not found");
        if bounty.status != STATUS_OPEN {
            panic!("bounty is not open");
        }
        bounty.hunter = Some(hunter.clone());
        bounty.status = STATUS_CLAIMED;
        env.storage().persistent().set(&key, &bounty);
        env.events().publish((symbol_short!("claimed"), hunter), bounty_id);
    }

    /// Approve the claimed work and pay the hunter. Only the owner can do this.
    pub fn approve_work(env: Env, bounty_id: u64) {
        let key = DataKey::Bounty(bounty_id);
        let mut bounty: Bounty = env
            .storage()
            .persistent()
            .get(&key)
            .expect("bounty not found");
        bounty.owner.require_auth();
        if bounty.status != STATUS_CLAIMED {
            panic!("bounty is not claimed");
        }
        let hunter = bounty.hunter.clone().expect("no hunter");
        let this = env.current_contract_address();
        TokenClient::new(&env, &bounty.token).transfer(&this, &hunter, &bounty.reward);
        bounty.status = STATUS_PAID;
        env.storage().persistent().set(&key, &bounty);
        env.events().publish((symbol_short!("paid"), hunter), bounty_id);
    }

    /// Cancel an open bounty and refund the owner.
    pub fn cancel_bounty(env: Env, bounty_id: u64) {
        let key = DataKey::Bounty(bounty_id);
        let mut bounty: Bounty = env
            .storage()
            .persistent()
            .get(&key)
            .expect("bounty not found");
        bounty.owner.require_auth();
        if bounty.status != STATUS_OPEN {
            panic!("only an open bounty can be cancelled");
        }
        let this = env.current_contract_address();
        TokenClient::new(&env, &bounty.token).transfer(&this, &bounty.owner, &bounty.reward);
        bounty.status = STATUS_CANCELLED;
        env.storage().persistent().set(&key, &bounty);
        env.events()
            .publish((symbol_short!("cancelled"), bounty.owner.clone()), bounty_id);
    }

    pub fn get_bounty(env: Env, bounty_id: u64) -> Option<Bounty> {
        env.storage().persistent().get(&DataKey::Bounty(bounty_id))
    }

    pub fn bounty_count(env: Env) -> u64 {
        let next: u64 = env.storage().instance().get(&DataKey::NextId).unwrap_or(1);
        next - 1
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;
    use soroban_sdk::{token::StellarAssetClient, Env};

    fn setup(env: &Env) -> (BountyRegistryClient<'_>, Address, Address, Address, Address) {
        env.mock_all_auths();
        let contract_id = env.register(BountyRegistry, ());
        let client = BountyRegistryClient::new(env, &contract_id);
        let owner = Address::generate(env);
        let hunter = Address::generate(env);
        let token_admin = Address::generate(env);
        let token = env.register_stellar_asset_contract_v2(token_admin);
        let token_id = token.address();
        StellarAssetClient::new(env, &token_id).mint(&owner, &1_000);
        (client, owner, hunter, token_id, contract_id)
    }

    #[test]
    fn escrow_claim_and_pay() {
        let env = Env::default();
        let (client, owner, hunter, token_id, contract_id) = setup(&env);
        let token = TokenClient::new(&env, &token_id);

        let id = client.create_bounty(&owner, &symbol_short!("docs"), &250, &token_id);
        assert_eq!(id, 1);
        assert_eq!(token.balance(&owner), 750);
        assert_eq!(token.balance(&contract_id), 250);

        client.claim_bounty(&id, &hunter);
        let claimed = client.get_bounty(&id).unwrap();
        assert_eq!(claimed.status, STATUS_CLAIMED);
        assert_eq!(claimed.hunter, Some(hunter.clone()));

        client.approve_work(&id);
        let paid = client.get_bounty(&id).unwrap();
        assert_eq!(paid.status, STATUS_PAID);
        assert_eq!(token.balance(&hunter), 250);
        assert_eq!(token.balance(&contract_id), 0);
        assert_eq!(client.bounty_count(), 1);
    }

    #[test]
    fn cancel_refunds_and_rejects_bad_states() {
        let env = Env::default();
        let (client, owner, hunter, token_id, contract_id) = setup(&env);
        let token = TokenClient::new(&env, &token_id);

        let id = client.create_bounty(&owner, &symbol_short!("audit"), &400, &token_id);
        assert_eq!(token.balance(&contract_id), 400);
        assert!(client
            .try_create_bounty(&owner, &symbol_short!("zero"), &0, &token_id)
            .is_err());
        client.cancel_bounty(&id);
        assert_eq!(client.get_bounty(&id).unwrap().status, STATUS_CANCELLED);
        assert_eq!(token.balance(&owner), 1_000);
        assert_eq!(token.balance(&contract_id), 0);
        assert!(client.try_claim_bounty(&id, &hunter).is_err());
        assert!(client.try_approve_work(&id).is_err());
    }
}
