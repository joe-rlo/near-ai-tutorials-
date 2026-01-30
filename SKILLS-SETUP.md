# NEAR Skills Setup Guide

This guide walks you through installing and configuring the NEAR agent skills needed for these tutorials.

## What Are Skills?

Skills are structured knowledge packages that give AI assistants (Claude, ChatGPT, Cursor, etc.) deep expertise in specific domains. When you load a NEAR skill, your AI gets access to:

- Complete API references and patterns
- Security best practices
- Code examples and anti-patterns
- Optimization techniques
- Chain-specific quirks and gotchas

Think of skills as "expert consultants" that your AI can reference while coding.

## Installation Methods

### Method 1: From ClawdHub (Recommended - Coming Soon)

```bash
# One-command install all NEAR skills
clawd install near-smart-contracts near-kit near-connect-hooks near-intents near-ai near-api-js near-connect

# Or install individually
clawd install near-smart-contracts
clawd install near-kit
```

### Method 2: Manual Installation

#### Prerequisites

- Git
- Your AI assistant configured with skill support (Clawdbot, Claude Desktop with skill plugins, etc.)

#### Step 1: Clone Skills Repository

```bash
# Create skills directory in your home folder
mkdir -p ~/.near-skills
cd ~/.near-skills

# Clone or download each skill
# (Replace with actual repository URLs once available)
git clone https://github.com/near/near-smart-contracts-skill.git near-smart-contracts
git clone https://github.com/near/near-kit-skill.git near-kit
git clone https://github.com/near/near-connect-hooks-skill.git near-connect-hooks
git clone https://github.com/near/near-intents-skill.git near-intents
git clone https://github.com/near/near-ai-skill.git near-ai
git clone https://github.com/near/near-api-js-skill.git near-api-js
git clone https://github.com/near/near-connect-skill.git near-connect
```

#### Step 2: Configure Your AI Assistant

The configuration depends on which AI assistant you're using:

**For Clawdbot:**
```bash
# Add to your workspace
cd ~/clawd/skills
ln -s ~/.near-skills/near-smart-contracts near-smart-contracts
ln -s ~/.near-skills/near-kit near-kit
ln -s ~/.near-skills/near-connect-hooks near-connect-hooks
ln -s ~/.near-skills/near-intents near-intents
ln -s ~/.near-skills/near-ai near-ai
ln -s ~/.near-skills/near-api-js near-api-js
ln -s ~/.near-skills/near-connect near-connect
```

**For Claude Desktop (with MCP):**
```json
// Add to your Claude config
{
  "skills": [
    { "path": "~/.near-skills/near-smart-contracts" },
    { "path": "~/.near-skills/near-kit" },
    { "path": "~/.near-skills/near-connect-hooks" },
    { "path": "~/.near-skills/near-intents" },
    { "path": "~/.near-skills/near-ai" }
  ]
}
```

**For Cursor:**
```
# Add to .cursorrules in your project
@skill ~/.near-skills/near-smart-contracts
@skill ~/.near-skills/near-kit
```

#### Step 3: Verify Installation

Test that skills are available:

**With Clawdbot:**
```bash
clawd skills list | grep near
```

**With other assistants**, prompt:
```
List available NEAR skills
```

You should see all 7 skills listed.

## Skill Descriptions

### 1. near-smart-contracts

**What it covers:**
- Rust smart contract structure
- State management with NEAR SDK collections
- Cross-contract calls and callbacks
- Security patterns (access control, reentrancy, overflow)
- Gas optimization
- Testing strategies
- NEP standards (NEP-141, NEP-171, etc.)

**When to load:**
- Writing Rust smart contracts
- Reviewing contract security
- Implementing token standards
- Optimizing gas usage

### 2. near-api-js

**What it covers:**
- JavaScript/TypeScript NEAR interaction
- Transaction building and signing
- Account management
- RPC provider usage
- KeyPair and cryptographic operations
- Fungible and non-fungible tokens
- Meta-transactions (gasless)
- Unit conversions (NEAR, yocto, gas)

**When to load:**
- Building Node.js scripts
- Low-level transaction construction
- Backend NEAR integration
- Wallet implementation

### 3. near-kit

**What it covers:**
- High-level TypeScript SDK
- Type-safe contract wrappers
- React hooks and providers
- Wallet integration patterns
- Sandbox testing
- Transaction builder
- Human-readable units

**When to load:**
- Building React/Next.js apps
- Type-safe contract interaction
- Frontend development
- Testing with sandbox

### 4. near-connect

**What it covers:**
- Multi-wallet support (HOT, Meteor, MyNearWallet, etc.)
- Sandbox-based wallet architecture
- Transaction signing
- NEP-413 message signing
- WalletConnect integration
- Custom wallet integration

**When to load:**
- Implementing wallet connection
- Supporting multiple wallets
- Custom wallet integration
- Browser-based signing

### 5. near-connect-hooks

**What it covers:**
- React hooks for NEAR wallets
- NearProvider setup
- View and call functions
- Token transfers
- Access key management
- Account info queries

**When to load:**
- React wallet integration
- Building wallet-connected UIs
- Managing wallet state
- Next.js/React apps

### 6. near-intents

**What it covers:**
- Cross-chain token swaps
- 1Click API integration
- Quote and deposit flow
- Chain-specific deposits (EVM, Solana, TON, etc.)
- Status polling
- React hooks for swaps

**When to load:**
- Building swap widgets
- Cross-chain features
- Bridge interfaces
- Multi-chain support

### 7. near-ai

**What it covers:**
- AI agent architecture
- Agent communication protocols
- AI model integration
- NEAR AI Hub integration
- Agent workflows
- Security and privacy
- Inference endpoints

**When to load:**
- Building AI agents on NEAR
- Integrating AI models
- Agent-based dApps
- AI-powered features

## Loading Skills for Tutorials

Each tutorial specifies which skills to load. Here's a quick reference:

| Tutorial | Required Skills | Optional Skills |
|----------|----------------|-----------------|
| 01-fungible-token | near-smart-contracts, near-kit, near-connect-hooks | near-api-js |
| 02-nft-marketplace | near-smart-contracts, near-kit, near-connect-hooks | - |
| 03-dao-voting | near-smart-contracts, near-kit, near-connect-hooks | - |
| 04-cross-chain-swap | near-intents, near-connect-hooks | near-kit |
| 05-defi-dashboard | near-kit, near-connect-hooks | near-api-js |
| 06-social-dapp | near-smart-contracts, near-kit, near-connect-hooks | - |
| 07-ai-agent | near-ai, near-smart-contracts, near-kit | near-connect-hooks |
| 08-multisig-wallet | near-smart-contracts, near-kit, near-connect-hooks | - |

## Best Practices

### 🎯 Load Only What You Need

More skills = more context = slower responses and higher token usage. Only load the skills required for your current task.

**Good:**
```
For a frontend-only dApp: Load near-kit + near-connect-hooks
For a contract: Load near-smart-contracts only
```

**Bad:**
```
Loading all 7 skills for every task
```

### 📚 Understand Skill Overlap

Some skills have overlapping functionality:

- **near-api-js** vs **near-kit**: Both do NEAR interaction, but near-kit is higher-level and type-safe. Use near-kit for apps, near-api-js for low-level operations.

- **near-connect** vs **near-connect-hooks**: near-connect is the core library, near-connect-hooks provides React bindings. Use near-connect-hooks for React apps.

### 🔄 Reload After Updates

Skills receive updates with new patterns and API changes. Refresh periodically:

```bash
cd ~/.near-skills
git pull --all  # Update all skills

# Or with clawd
clawd skills update
```

### 📖 Reference Documentation

Skills contain reference docs in their `references/` directories. When you need details:

```
Prompt: "Show me the near-kit transaction builder reference"
```

## Troubleshooting

### "Skill not found"

**Check installation:**
```bash
ls -la ~/.near-skills/
```

**Verify symlinks (if using):**
```bash
ls -la ~/clawd/skills/ | grep near
```

**Check AI assistant configuration** - ensure skills path is correct in config files.

### "AI doesn't seem to use the skill"

**Explicitly mention the skill in prompts:**
```
"Using the near-smart-contracts skill, create a fungible token contract"
```

**Check token limits** - if you hit context limits, the skill might be truncated.

**Reload skills** - restart your AI assistant to refresh skill context.

### "Outdated API or patterns"

**Update skills:**
```bash
cd ~/.near-skills/near-kit
git pull
```

**Report issues** - if patterns are outdated, report to the skill repository.

## Development Environment Setup

Beyond skills, you'll need these tools installed:

### Required Tools

**Node.js (v18+):**
```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

**Rust (v1.70+):**
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown
```

**NEAR CLI:**
```bash
npm install -g near-cli-rs
```

### Testnet Setup

**Create testnet account:**
```bash
near account create-account fund-myself my-dev-account.testnet '1 NEAR' \
  autogenerate-new-keypair save-to-keychain network-config testnet create
```

**Check balance:**
```bash
near account view-account-summary my-dev-account.testnet network-config testnet
```

### IDE Configuration

**VS Code extensions (recommended):**
- Rust Analyzer
- rust-syntax
- Even Better TOML
- ESLint
- Prettier

**Cursor setup:**
Add `.cursorrules` to project root with your loaded skills.

## Updating This Guide

Skills and tools evolve. If you find outdated information:

1. Check the latest skill documentation in `~/.near-skills/<skill-name>/`
2. Visit the official NEAR documentation: https://docs.near.org
3. Open an issue or PR in this repository

## Resources

- **NEAR Documentation**: https://docs.near.org
- **NEAR Examples**: https://github.com/near-examples
- **Skills Hub** (coming soon): https://clawdhub.com
- **NEAR DevHub**: https://devhub.near.org

## Support

- **Discord**: https://near.chat
- **Telegram**: https://t.me/neardev
- **DevHub**: https://devhub.near.org

---

**Next Steps**: Return to [README.md](README.md) to pick your first tutorial!
