# Fungible Token - Code Implementation

Complete working implementation of a NEP-141 fungible token with React frontend.

## Structure

```
.
├── contracts/          # Rust smart contract
│   ├── src/
│   │   └── lib.rs     # NEP-141 implementation
│   ├── Cargo.toml
│   └── tests/         # Integration tests
├── frontend/           # React application
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── deploy.sh          # Deployment script
```

## Quick Start

### 1. Build and Test Contract

```bash
cd contracts
cargo test
cargo build --target wasm32-unknown-unknown --release
```

### 2. Deploy to Testnet

```bash
# From code/ directory
chmod +x deploy.sh
./deploy.sh my-token.testnet
```

### 3. Run Frontend

```bash
cd frontend
cp .env.example .env
# Edit .env and set VITE_CONTRACT_ID=my-token.testnet
npm install
npm run dev
```

Open http://localhost:5173

## Contract Interface

### View Methods (Free)

- `ft_metadata()` - Get token metadata
- `ft_total_supply()` - Get total supply
- `ft_balance_of(account_id)` - Get account balance
- `storage_balance_of(account_id)` - Check storage deposit
- `get_owner()` - Get contract owner

### Change Methods (Require Gas)

- `ft_transfer(receiver_id, amount, memo)` - Transfer tokens (1 yoctoNEAR deposit)
- `storage_deposit(account_id)` - Register account (0.00125 NEAR deposit)
- `mint(account_id, amount)` - Mint tokens (owner only)
- `burn(amount)` - Burn your tokens

## Testing

### Unit Tests

```bash
cd contracts
cargo test
```

### Integration Tests

```bash
cd contracts
cargo test --test integration
```

## Frontend Development

The frontend uses:
- **Vite** for fast development
- **React 18** with TypeScript
- **near-kit** for NEAR interaction
- **near-connect-hooks** for wallet integration

### Project Structure

```
frontend/src/
├── components/
│   ├── WalletButton.tsx    # Wallet connection
│   ├── TokenInfo.tsx       # Display metadata
│   ├── Balance.tsx         # User balance
│   ├── TransferForm.tsx    # Transfer tokens
│   └── MintForm.tsx        # Mint tokens (owner only)
├── App.tsx                 # Main app component
├── App.css                 # Styles
└── main.tsx                # Entry point
```

### Environment Variables

Create `frontend/.env`:

```env
VITE_CONTRACT_ID=my-token.testnet
VITE_NETWORK=testnet
```

## Customization

### Change Token Metadata

Edit `deploy.sh`:

```bash
INITIAL_SUPPLY="1000000000000000000000000"  # 1M tokens with 18 decimals
# In the deploy command, change metadata:
# {"name":"My Token","symbol":"MTK","decimals":18}
```

### Add Features

Common extensions:
- **Allowances**: Let others spend your tokens
- **Vesting**: Lock tokens with release schedule
- **Pausable**: Emergency pause transfers
- **Burnable by owner**: Admin burn capability
- **Snapshots**: Record balances at specific blocks

## Deployment to Mainnet

1. Create mainnet account
2. Update `deploy.sh`:
   ```bash
   # Change network-config to mainnet
   network-config mainnet
   ```
3. Deploy:
   ```bash
   ./deploy.sh my-token.near
   ```
4. Update frontend `.env`:
   ```env
   VITE_NETWORK=mainnet
   ```

## Security Considerations

Before mainnet deployment:

1. **Audit the contract** - Review all security patterns
2. **Test thoroughly** - Run all tests, try to break it
3. **Start small** - Deploy with limited supply first
4. **Monitor** - Watch for unusual activity
5. **Plan upgrades** - Consider migration strategy

## Troubleshooting

### Contract Build Fails

```bash
rustup target add wasm32-unknown-unknown
cargo clean
cargo build --target wasm32-unknown-unknown --release
```

### Frontend Connection Issues

- Check `VITE_CONTRACT_ID` matches deployed contract
- Verify `VITE_NETWORK` is correct (testnet/mainnet)
- Clear browser cache and reload

### Transaction Fails

- Ensure account has storage deposit: Call `storage_deposit` first
- Check sufficient balance for transfer
- Verify 1 yoctoNEAR attached to `ft_transfer`

## Resources

- [NEP-141 Specification](https://github.com/near/NEPs/blob/master/neps/nep-0141.md)
- [NEAR SDK Docs](https://docs.near.org/sdk/rust/introduction)
- [near-kit Documentation](https://github.com/near/near-kit)
- [Example Tokens](https://github.com/near-examples/FT)

## License

MIT License - See [LICENSE](../../../LICENSE) for details.
