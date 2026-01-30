# NFT Marketplace Walkthrough

## Architecture

```
NFT Contract (NEP-171)          Marketplace Contract
├── Token storage               ├── Listings (price, seller)
├── Metadata                    ├── Offers (buyer, amount)
├── Ownership tracking          ├── Sales tracking
└── Approvals                   └── Fee distribution

         ↕ Cross-contract calls
         
    React Frontend (near-kit)
```

## Key Concepts

### NEP-171 (NFT Standard)

Required methods for interoperability with wallets and marketplaces.

### Cross-Contract Calls

Marketplace calls NFT contract to transfer ownership:
```rust
ext_nft_contract::nft_transfer(
    receiver_id,
    token_id,
    approval_id,
    memo,
    contract_id,
    1,
    GAS_FOR_NFT_TRANSFER
)
.then(
    Self::ext(env::current_account_id())
        .resolve_purchase(buyer_id, price)
)
```

### Storage Pattern

Sellers pay for marketplace storage:
```rust
#[payable]
fn list_nft(&mut self) {
    let deposit = env::attached_deposit();
    assert!(deposit >= LISTING_STORAGE_COST);
}
```

### Royalties

Track original creator, pay percentage on each sale:
```rust
let royalty = price * token.royalty_percentage / 10_000;
Promise::new(token.creator_id).transfer(royalty);
```

## Security Considerations

1. **Validate transfers**: Ensure caller owns NFT before listing
2. **Callback handling**: Check NFT transfer succeeded before completing sale
3. **Reentrancy**: Update state before external calls
4. **Storage attacks**: Charge adequate storage deposits
