# Tutorial 01: Fungible Token (FT)

Build a complete NEP-141 fungible token with minting, burning, transfers, and a React frontend for interacting with the token.

## What You'll Build

- **Smart Contract**: NEP-141 compliant fungible token in Rust
  - Minting and burning
  - Transfers with memo support
  - Storage deposit management
  - Total supply tracking
  - Owner controls

- **Frontend**: React app with wallet integration
  - Connect wallet (multiple wallets supported)
  - View token balance
  - Transfer tokens
  - Mint new tokens (owner only)
  - Transaction history

## Skills Required

Load these skills in your AI assistant:
- ✅ `near-smart-contracts` - For Rust contract development
- ✅ `near-kit` - For TypeScript NEAR interaction
- ✅ `near-connect-hooks` - For React wallet integration

## Prerequisites

- Node.js 18+
- Rust 1.70+
- NEAR CLI installed
- Testnet account with funds

## Learning Objectives

By completing this tutorial, you'll learn:
- NEP-141 fungible token standard
- Storage deposit patterns
- Access control in NEAR contracts
- Type-safe contract interaction with near-kit
- React wallet integration
- Contract testing strategies

## Time to Complete

- **Prompting**: 5-10 minutes (4 prompts)
- **Testing & Deployment**: 10-15 minutes
- **Total**: 15-25 minutes

## What's Next

After completing this tutorial:
- Customize token metadata (name, symbol, decimals)
- Add allowance system (spending limits)
- Implement token vesting
- Create token sale contract
- Try [Tutorial 02: NFT Marketplace](../02-nft-marketplace/)

## File Structure

```
01-fungible-token/
├── README.md          # This file
├── PROMPT.md          # Copy-paste prompts
├── WALKTHROUGH.md     # Code explanation
└── code/
    ├── contracts/
    │   ├── Cargo.toml
    │   ├── src/
    │   │   └── lib.rs
    │   └── tests/
    │       └── integration.rs
    └── frontend/
        ├── package.json
        ├── src/
        │   ├── App.tsx
        │   ├── components/
        │   └── hooks/
        └── vite.config.ts
```

## Quick Start

1. Open your AI assistant (Claude, ChatGPT, Cursor)
2. Load the required skills
3. Copy prompts from `PROMPT.md` one by one
4. Test the generated code:
   ```bash
   cd code/contracts
   cargo test
   
   cd ../frontend
   npm install
   npm run dev
   ```

5. Deploy to testnet:
   ```bash
   cd code/contracts
   ./deploy.sh
   ```

## Expected Output

**Contract capabilities:**
- `ft_transfer` - Transfer tokens between accounts
- `ft_balance_of` - Query token balance
- `ft_total_supply` - Get total supply
- `mint` - Mint new tokens (owner only)
- `burn` - Burn your tokens
- `storage_deposit` - Register account for token usage

**Frontend features:**
- Wallet connection (HOT, Meteor, MyNearWallet, etc.)
- Live balance updates
- Transfer form with validation
- Minting interface (for contract owner)
- Transaction status feedback

## Resources

- [NEP-141 Spec](https://github.com/near/NEPs/blob/master/neps/nep-0141.md)
- [NEAR SDK Docs](https://docs.near.org/sdk/rust/introduction)
- [Storage Management](https://docs.near.org/develop/contracts/storage)
