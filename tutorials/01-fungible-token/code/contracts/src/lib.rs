use near_sdk::borsh::{self, BorshDeserialize, BorshSerialize};
use near_sdk::collections::{LazyOption, LookupMap};
use near_sdk::json_types::U128;
use near_sdk::serde::{Deserialize, Serialize};
use near_sdk::{
    env, near_bindgen, AccountId, Balance, BorshStorageKey, PanicOnDefault, Promise,
};

/// Storage cost per account (approximately 125 bytes)
const STORAGE_COST: Balance = 1_250_000_000_000_000_000_000; // 0.00125 NEAR

#[derive(BorshSerialize, BorshStorageKey)]
enum StorageKey {
    Balances,
    Metadata,
}

#[derive(BorshDeserialize, BorshSerialize, Serialize, Deserialize, Clone)]
#[serde(crate = "near_sdk::serde")]
pub struct FungibleTokenMetadata {
    pub name: String,
    pub symbol: String,
    pub decimals: u8,
    pub icon: Option<String>,
}

#[near_bindgen]
#[derive(BorshDeserialize, BorshSerialize, PanicOnDefault)]
pub struct FungibleToken {
    owner_id: AccountId,
    total_supply: Balance,
    balances: LookupMap<AccountId, Balance>,
    metadata: LazyOption<FungibleTokenMetadata>,
}

#[near_bindgen]
impl FungibleToken {
    #[init]
    pub fn new(owner_id: AccountId, total_supply: U128, metadata: FungibleTokenMetadata) -> Self {
        let mut contract = Self {
            owner_id: owner_id.clone(),
            total_supply: total_supply.0,
            balances: LookupMap::new(StorageKey::Balances),
            metadata: LazyOption::new(StorageKey::Metadata, Some(&metadata)),
        };

        // Register owner and give them total supply
        contract.balances.insert(&owner_id, &total_supply.0);

        // Emit event
        env::log_str(&format!(
            "EVENT_JSON:{{\"standard\":\"nep141\",\"version\":\"1.0.0\",\"event\":\"ft_mint\",\"data\":[{{\"owner_id\":\"{}\",\"amount\":\"{}\"}}]}}",
            owner_id, total_supply.0
        ));

        contract
    }

    // ========== NEP-141 Core ==========

    #[payable]
    pub fn ft_transfer(&mut self, receiver_id: AccountId, amount: U128, memo: Option<String>) {
        // Require exactly 1 yoctoNEAR for security
        assert_eq!(
            env::attached_deposit(),
            1,
            "Requires attached deposit of exactly 1 yoctoNEAR"
        );

        let sender_id = env::predecessor_account_id();
        let amount = amount.0;

        // Get sender balance
        let sender_balance = self
            .balances
            .get(&sender_id)
            .expect("Sender not registered");

        // Check sufficient balance
        assert!(
            sender_balance >= amount,
            "Insufficient balance: has {}, needs {}",
            sender_balance,
            amount
        );

        // Register receiver if needed
        if !self.balances.contains_key(&receiver_id) {
            panic!("Receiver {} is not registered", receiver_id);
        }

        let receiver_balance = self.balances.get(&receiver_id).unwrap_or(0);

        // Update balances
        self.balances
            .insert(&sender_id, &(sender_balance - amount));
        self.balances
            .insert(&receiver_id, &(receiver_balance + amount));

        // Log event
        let memo_str = memo.unwrap_or_default();
        env::log_str(&format!(
            "EVENT_JSON:{{\"standard\":\"nep141\",\"version\":\"1.0.0\",\"event\":\"ft_transfer\",\"data\":[{{\"old_owner_id\":\"{}\",\"new_owner_id\":\"{}\",\"amount\":\"{}\",\"memo\":\"{}\"}}]}}",
            sender_id, receiver_id, amount, memo_str
        ));
    }

    pub fn ft_balance_of(&self, account_id: AccountId) -> U128 {
        U128(self.balances.get(&account_id).unwrap_or(0))
    }

    pub fn ft_total_supply(&self) -> U128 {
        U128(self.total_supply)
    }

    // ========== NEP-145 Storage Management ==========

    #[payable]
    pub fn storage_deposit(&mut self, account_id: Option<AccountId>) -> serde_json::Value {
        let account = account_id.unwrap_or_else(|| env::predecessor_account_id());
        let attached = env::attached_deposit();

        assert!(
            attached >= STORAGE_COST,
            "Insufficient deposit. Required: {} yoctoNEAR",
            STORAGE_COST
        );

        // Register account if not already registered
        if !self.balances.contains_key(&account) {
            self.balances.insert(&account, &0);
        }

        // Refund excess
        let refund = attached - STORAGE_COST;
        if refund > 0 {
            Promise::new(env::predecessor_account_id()).transfer(refund);
        }

        serde_json::json!({
            "total": STORAGE_COST.to_string(),
            "available": "0"
        })
    }

    pub fn storage_balance_of(&self, account_id: AccountId) -> Option<serde_json::Value> {
        if self.balances.contains_key(&account_id) {
            Some(serde_json::json!({
                "total": STORAGE_COST.to_string(),
                "available": "0"
            }))
        } else {
            None
        }
    }

    // ========== Metadata ==========

    pub fn ft_metadata(&self) -> FungibleTokenMetadata {
        self.metadata.get().unwrap()
    }

    // ========== Admin Functions ==========

    pub fn mint(&mut self, account_id: AccountId, amount: U128) {
        self.assert_owner();

        let amount = amount.0;

        // Register account if needed
        if !self.balances.contains_key(&account_id) {
            self.balances.insert(&account_id, &0);
        }

        let balance = self.balances.get(&account_id).unwrap_or(0);
        self.balances.insert(&account_id, &(balance + amount));
        self.total_supply += amount;

        env::log_str(&format!(
            "EVENT_JSON:{{\"standard\":\"nep141\",\"version\":\"1.0.0\",\"event\":\"ft_mint\",\"data\":[{{\"owner_id\":\"{}\",\"amount\":\"{}\"}}]}}",
            account_id, amount
        ));
    }

    pub fn burn(&mut self, amount: U128) {
        let account_id = env::predecessor_account_id();
        let amount = amount.0;

        let balance = self
            .balances
            .get(&account_id)
            .expect("Account not registered");

        assert!(
            balance >= amount,
            "Insufficient balance to burn: has {}, needs {}",
            balance,
            amount
        );

        self.balances.insert(&account_id, &(balance - amount));
        self.total_supply -= amount;

        env::log_str(&format!(
            "EVENT_JSON:{{\"standard\":\"nep141\",\"version\":\"1.0.0\",\"event\":\"ft_burn\",\"data\":[{{\"owner_id\":\"{}\",\"amount\":\"{}\"}}]}}",
            account_id, amount
        ));
    }

    pub fn get_owner(&self) -> AccountId {
        self.owner_id.clone()
    }

    // ========== Internal ==========

    fn assert_owner(&self) {
        assert_eq!(
            env::predecessor_account_id(),
            self.owner_id,
            "Only owner can call this method"
        );
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use near_sdk::test_utils::{accounts, VMContextBuilder};
    use near_sdk::testing_env;

    fn get_context(predecessor: AccountId) -> VMContextBuilder {
        let mut builder = VMContextBuilder::new();
        builder.predecessor_account_id(predecessor);
        builder
    }

    fn setup_contract() -> FungibleToken {
        let mut context = get_context(accounts(0));
        testing_env!(context.build());

        FungibleToken::new(
            accounts(0),
            U128(1_000_000_000_000_000_000_000_000),
            FungibleTokenMetadata {
                name: "My Token".to_string(),
                symbol: "MTK".to_string(),
                decimals: 18,
                icon: None,
            },
        )
    }

    #[test]
    fn test_new() {
        let contract = setup_contract();
        assert_eq!(contract.ft_total_supply().0, 1_000_000_000_000_000_000_000_000);
        assert_eq!(contract.ft_balance_of(accounts(0)).0, 1_000_000_000_000_000_000_000_000);
        let metadata = contract.ft_metadata();
        assert_eq!(metadata.name, "My Token");
        assert_eq!(metadata.symbol, "MTK");
        assert_eq!(metadata.decimals, 18);
    }

    #[test]
    fn test_transfer() {
        let mut contract = setup_contract();

        // Register receiver
        let mut context = get_context(accounts(1));
        context.attached_deposit(STORAGE_COST);
        testing_env!(context.build());
        contract.storage_deposit(Some(accounts(1)));

        // Transfer from owner to accounts(1)
        let mut context = get_context(accounts(0));
        context.attached_deposit(1);
        testing_env!(context.build());
        contract.ft_transfer(accounts(1), U128(100), None);

        assert_eq!(contract.ft_balance_of(accounts(0)).0, 1_000_000_000_000_000_000_000_000 - 100);
        assert_eq!(contract.ft_balance_of(accounts(1)).0, 100);
    }

    #[test]
    #[should_panic(expected = "Insufficient balance")]
    fn test_transfer_insufficient_balance() {
        let mut contract = setup_contract();

        let mut context = get_context(accounts(1));
        context.attached_deposit(STORAGE_COST);
        testing_env!(context.build());
        contract.storage_deposit(Some(accounts(1)));

        context.attached_deposit(1);
        testing_env!(context.build());
        contract.ft_transfer(accounts(2), U128(100), None);
    }

    #[test]
    fn test_mint() {
        let mut contract = setup_contract();

        let mut context = get_context(accounts(0));
        testing_env!(context.build());
        contract.mint(accounts(1), U128(500));

        assert_eq!(contract.ft_balance_of(accounts(1)).0, 500);
        assert_eq!(contract.ft_total_supply().0, 1_000_000_000_000_000_000_000_000 + 500);
    }

    #[test]
    #[should_panic(expected = "Only owner")]
    fn test_mint_unauthorized() {
        let mut contract = setup_contract();

        let mut context = get_context(accounts(1));
        testing_env!(context.build());
        contract.mint(accounts(1), U128(500));
    }

    #[test]
    fn test_burn() {
        let mut contract = setup_contract();

        let mut context = get_context(accounts(0));
        testing_env!(context.build());
        contract.burn(U128(100));

        assert_eq!(contract.ft_balance_of(accounts(0)).0, 1_000_000_000_000_000_000_000_000 - 100);
        assert_eq!(contract.ft_total_supply().0, 1_000_000_000_000_000_000_000_000 - 100);
    }
}
