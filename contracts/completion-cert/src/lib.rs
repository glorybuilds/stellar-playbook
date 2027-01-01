//! Stellar Commons — Completion Certificate contract.
//!
//! An issuer (a course or the Stellar Commons platform) issues a certificate
//! to a learner for a course symbol. Anyone can read a certificate back, and
//! the issuer must authorise every issuance, so a third party can verify who
//! awarded what, to whom, and when — on-chain, without an account or a backend.

#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, Symbol};

const DAY_IN_LEDGERS: u32 = 17_280;
const LIFETIME: u32 = 30 * DAY_IN_LEDGERS;

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    NextId,
    Cert(u64),
    LearnerCount(Address),
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Certificate {
    pub id: u64,
    pub issuer: Address,
    pub learner: Address,
    pub course: Symbol,
    pub awarded_at: u64,
}

#[contract]
pub struct CompletionCertificate;

#[contractimpl]
impl CompletionCertificate {
    /// Issue a certificate. `issuer` must sign the transaction.
    pub fn issue(env: Env, issuer: Address, learner: Address, course: Symbol) -> u64 {
        issuer.require_auth();

        let id: u64 = env.storage().instance().get(&DataKey::NextId).unwrap_or(1);
        let certificate = Certificate {
            id,
            issuer: issuer.clone(),
            learner: learner.clone(),
            course: course.clone(),
            awarded_at: env.ledger().timestamp(),
        };

        let key = DataKey::Cert(id);
        env.storage().persistent().set(&key, &certificate);
        env.storage()
            .persistent()
            .extend_ttl(&key, DAY_IN_LEDGERS, LIFETIME);
        env.storage().instance().set(&DataKey::NextId, &(id + 1));

        let lkey = DataKey::LearnerCount(learner.clone());
        let count: u32 = env.storage().persistent().get(&lkey).unwrap_or(0);
        env.storage().persistent().set(&lkey, &(count + 1));
        env.storage()
            .persistent()
            .extend_ttl(&lkey, DAY_IN_LEDGERS, LIFETIME);

        env.events()
            .publish((symbol_short!("issued"), issuer, learner), (id, course));
        id
    }

    pub fn get_certificate(env: Env, id: u64) -> Option<Certificate> {
        env.storage().persistent().get(&DataKey::Cert(id))
    }

    pub fn certificate_count(env: Env, learner: Address) -> u32 {
        env.storage()
            .persistent()
            .get(&DataKey::LearnerCount(learner))
            .unwrap_or(0)
    }

    pub fn total_issued(env: Env) -> u64 {
        let next: u64 = env.storage().instance().get(&DataKey::NextId).unwrap_or(1);
        next - 1
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;

    #[test]
    fn issue_and_read_back() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register(CompletionCertificate, ());
        let client = CompletionCertificateClient::new(&env, &contract_id);
        let issuer = Address::generate(&env);
        let learner = Address::generate(&env);

        let id = client.issue(&issuer, &learner, &symbol_short!("orbit101"));
        assert_eq!(id, 1);
        let cert = client.get_certificate(&id).unwrap();
        assert_eq!(cert.issuer, issuer);
        assert_eq!(cert.learner, learner);
        assert_eq!(cert.course, symbol_short!("orbit101"));
        assert_eq!(client.certificate_count(&learner), 1);
        assert_eq!(client.total_issued(), 1);

        let id2 = client.issue(&issuer, &learner, &symbol_short!("soroban"));
        assert_eq!(id2, 2);
        assert_eq!(client.certificate_count(&learner), 2);
        assert!(client.get_certificate(&99).is_none());
    }

    #[test]
    fn issue_requires_issuer_auth() {
        let env = Env::default();
        let contract_id = env.register(CompletionCertificate, ());
        let client = CompletionCertificateClient::new(&env, &contract_id);
        let issuer = Address::generate(&env);
        let learner = Address::generate(&env);
        let res = client.try_issue(&issuer, &learner, &symbol_short!("orbit101"));
        assert!(res.is_err());
    }
}
