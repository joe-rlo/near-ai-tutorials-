# Skills Setup

Install the official NEAR agent skills from [**near/agent-skills**](https://github.com/near/agent-skills).

## Install All Skills

```bash
npx skills add near/agent-skills
```

Or with your preferred package manager:
```bash
pnpm dlx skills add near/agent-skills
yarn dlx skills add near/agent-skills
bunx skills add near/agent-skills
```

## Install Individual Skills

```bash
npx skills add near/agent-skills --skill near-smart-contracts
npx skills add near/agent-skills --skill near-kit
npx skills add near/agent-skills --skill near-connect-hooks
npx skills add near/agent-skills --skill near-intents
npx skills add near/agent-skills --skill near-ai
npx skills add near/agent-skills --skill near-api-js
npx skills add near/agent-skills --skill near-connect
```

## Available Skills

| Skill | Purpose |
|-------|---------|
| **near-smart-contracts** | Rust contract development, security, NEP standards |
| **near-kit** | TypeScript SDK, type-safe contracts, React hooks |
| **near-api-js** | JS/TS blockchain interaction, transactions, tokens |
| **near-connect** | Multi-wallet connector, transaction signing |
| **near-connect-hooks** | React hooks for wallet integration |
| **near-intents** | Cross-chain swaps via 1Click API |
| **near-ai** | AI agent development on NEAR |

## Which Skills Per Tutorial

| Tutorial | Required Skills |
|----------|----------------|
| 01 Fungible Token | `near-smart-contracts`, `near-kit`, `near-connect-hooks` |
| 02 NFT Marketplace | `near-smart-contracts`, `near-kit`, `near-connect-hooks` |
| 03 DAO Voting | `near-smart-contracts`, `near-kit`, `near-connect-hooks` |
| 04 Cross-Chain Swap | `near-intents`, `near-connect-hooks` |
| 05 DeFi Dashboard | `near-kit`, `near-connect-hooks` |
| 06 Social dApp | `near-smart-contracts`, `near-kit`, `near-connect-hooks` |
| 07 AI Agent | `near-ai`, `near-smart-contracts`, `near-kit` |
| 08 Multisig Wallet | `near-smart-contracts`, `near-kit`, `near-connect-hooks` |

**Load only what you need.** More skills = more context = slower responses.

## Dev Environment

You'll also need:

```bash
# Node.js 18+
nvm install 18

# Rust + WASM target
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown

# NEAR CLI
npm install -g near-cli-rs

# Testnet account
near account create-account fund-myself my-account.testnet '1 NEAR' \
  autogenerate-new-keypair save-to-keychain network-config testnet create
```
