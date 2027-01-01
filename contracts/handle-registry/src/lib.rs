//! Stellar Commons — Handle Registry contract.
//!
//! The on-chain registry behind the SEP-2-shaped handles idea: an owner
//! registers one unique handle (Symbol) bound to their Stellar Address, can
//! release it, and anyone can resolve handle -> address or reverse lookup
//! address -> handle with read-only simulation. Registration requires the
//! owner's signature, so the mapping is not self-declared.

#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, Symbol};

const DAY_IN_LEDGERS: u32 = 17_280;
const LIFETIME: u32 = 30 * DAY_IN_LEDGERS;

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Handle(Symbol),
    Reverse(Address),
    Count,
}

#[contract]
pub struct HandleRegistry;

#[contractimpl]
impl HandleRegistry {
    /// Register `handle` for `owner`. `owner` must sign.
    pub fn register(env: Env, owner: Address, handle: Symbol) -> bool {
        owner.require_auth();

        let hkey = DataKey::Handle(handle.clone());
        let rkey = DataKey::Reverse(owner.clone());
        if env.storage().persistent().has(&hkey) {
            panic!("handle already taken");
        }
        if env.storage().persistent().has(&rkey) {
            panic!("owner already has a handle");
        }

        env.storage().persistent().set(&hkey, &owner);
        env.storage()
            .persistent()
            .extend_ttl(&hkey, DAY_IN_LEDGERS, LIFETIME);
        env.storage().persistent().set(&rkey, &handle);
        env.storage()
            .persistent()
            .extend_ttl(&rkey, DAY_IN_LEDGERS, LIFETIME);

        let count: u32 = env.storage().instance().get(&DataKey::Count).unwrap_or(0);
        env.storage().instance().set(&DataKey::Count, &(count + 1));

        env.events().publish((symbol_short!("register"), owner), handle);
        true
    }

    /// Release a handle. Only its current owner can do this.
    pub fn release(env: Env, owner: Address, handle: Symbol) -> bool {
        owner.require_auth();

        let hkey = DataKey::Handle(handle.clone());
        let holder: Option<Address> = env.storage().persistent().get(&hkey);
        if holder != Some(owner.clone()) {
            panic!("not the handle owner");
        }

        env.storage().persistent().remove(&hkey);
        env.storage().persistent().remove(&DataKey::Reverse(owner.clone()));

        let count: u32 = env.storage().instance().get(&DataKey::Count).unwrap_or(0);
        env.storage().instance().set(&DataKey::Count, &count.saturating_sub(1));

        env.events().publish((symbol_short!("released"), owner), handle);
        true
    }

    pub fn resolve(env: Env, handle: Symbol) -> Option<Address> {
        env.storage().persistent().get(&DataKey::Handle(handle))
    }

    pub fn reverse(env: Env, owner: Address) -> Option<Symbol> {
        env.storage().persistent().get(&DataKey::Reverse(owner))
    }

    pub fn handle_count(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::Count).unwrap_or(0)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;

    #[test]
    fn register_resolve_reverse_release() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(HandleRegistry, ());
        let client = HandleRegistryClient::new(&env, &contract_id);
        let owner = Address::generate(&env);
        let other = Address::generate(&env);
        let handle = Symbol::new(&env, "stellacommons");

        assert!(client.register(&owner, &handle));
        assert_eq!(client.resolve(&handle), Some(owner.clone()));
        assert_eq!(client.reverse(&owner), Some(handle.clone()));
        assert!(client.resolve(&Symbol::new(&env, "nobody")).is_none());
        assert_eq!(client.handle_count(), 1);

        // A handle can only be taken once, and one owner holds one handle.
        assert!(client.try_register(&other, &handle).is_err());
        assert!(client
            .try_register(&owner, &Symbol::new(&env, "second"))
            .is_err());

        // Only the owner can release it.
        assert!(client.try_release(&other, &handle).is_err());
        assert!(client.release(&owner, &handle));
        assert!(client.resolve(&handle).is_none());
        assert!(client.reverse(&owner).is_none());
        assert_eq!(client.handle_count(), 0);
    }
}
