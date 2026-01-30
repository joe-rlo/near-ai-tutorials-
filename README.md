# NEAR AI Tutorials

> **From concept to code in a couple of prompts.**

Build real NEAR dApps using AI agent skills. Each tutorial provides the exact prompts and complete working code to go from zero to deployed in minutes.

## Values

We believe in simple over complex, minimal APIs, and shipping things that work. Read **[VALUES.md](VALUES.md)** — it governs every tutorial, prompt, and line of code in this repo.

## What This Is

This repository demonstrates the power of AI-assisted NEAR development. Instead of reading documentation for hours, you load the right skills into your AI assistant and prompt your way to production-ready code.

Each tutorial shows you:
- ✨ **3-5 prompts** that build a complete NEAR application
- 🎯 **Which skills to load** for each project
- 💻 **Working, deployable code** (contracts + frontends)
- 📖 **A plan** reviewed against our values before implementation
- 📚 **Explanations** of what was generated and why it works

## Who This Is For

- **New NEAR developers** who want to learn by building
- **Experienced devs** exploring AI-assisted development
- **Anyone** who wants to prototype NEAR dApps fast

## Philosophy: Concept to Code

Traditional approach:
1. Read docs for 2-3 hours
2. Copy/paste examples
3. Debug for another 2 hours
4. Maybe have something working

**AI-powered approach:**
1. Load the right skills (30 seconds)
2. Prompt what you want to build (3-5 prompts)
3. Get working code with tests (5-10 minutes)
4. Iterate and customize

## Quick Start

### 1. Install NEAR Agent Skills

Install from [**near/agent-skills**](https://github.com/near/agent-skills):

```bash
npx skills add near/agent-skills
```

Or install individual skills:
```bash
npx skills add near/agent-skills --skill near-smart-contracts
npx skills add near/agent-skills --skill near-kit
npx skills add near/agent-skills --skill near-intents
```

See [SKILLS-SETUP.md](SKILLS-SETUP.md) for more options (pnpm, yarn, bun).

### 2. Pick a Tutorial

Browse `tutorials/` and choose what you want to build:

| Tutorial | What You'll Build | Skills Used | Difficulty |
|----------|-------------------|-------------|------------|
| [01-fungible-token](tutorials/01-fungible-token/) | FT contract + minting UI | `near-smart-contracts`, `near-kit`, `near-connect-hooks` | ⭐ Beginner |
| [02-nft-marketplace](tutorials/02-nft-marketplace/) | NFT minting + marketplace | `near-smart-contracts`, `near-kit`, `near-connect-hooks` | ⭐⭐ Intermediate |
| [03-dao-voting](tutorials/03-dao-voting/) | DAO with proposals + voting | `near-smart-contracts`, `near-kit`, `near-connect-hooks` | ⭐⭐ Intermediate |
| [04-cross-chain-swap](tutorials/04-cross-chain-swap/) | Multi-chain swap widget | `near-intents`, `near-connect-hooks` | ⭐⭐ Intermediate |
| [05-defi-dashboard](tutorials/05-defi-dashboard/) | Portfolio tracker | `near-kit`, `near-connect-hooks` | ⭐ Beginner |
| [06-social-dapp](tutorials/06-social-dapp/) | Social features (NEAR Social) | `near-smart-contracts`, `near-kit`, `near-connect-hooks` | ⭐⭐ Intermediate |
| [07-ai-agent](tutorials/07-ai-agent/) | AI agent on NEAR | `near-ai`, `near-smart-contracts`, `near-kit` | ⭐⭐⭐ Advanced |
| [08-multisig-wallet](tutorials/08-multisig-wallet/) | Multi-signature wallet | `near-smart-contracts`, `near-kit`, `near-connect-hooks` | ⭐⭐⭐ Advanced |

### 3. Load Skills & Run Prompts

Each tutorial has a `PROMPT.md` file with numbered prompts. Copy them into your AI assistant (Claude, ChatGPT, Cursor, etc.) with the required skills loaded.

**Example workflow:**

```bash
cd tutorials/01-fungible-token
cat PROMPT.md
# Copy prompts 1-4 into Claude with near-smart-contracts + near-kit loaded
```

### 4. Build & Deploy

The generated code includes everything you need:
- `package.json` / `Cargo.toml` with all dependencies
- Tests (unit + integration)
- Deployment scripts
- Frontend configurations

```bash
cd code
npm install
npm test
npm run build
npm run deploy:testnet
```

## Tutorial Structure

Each tutorial contains:

```
01-tutorial-name/
├── README.md           # What we're building, prerequisites
├── PLAN.md            # Architecture + values review (reviewed BEFORE code)
├── PROMPT.md          # The exact prompts (copy-paste ready)
├── WALKTHROUGH.md     # Explanation of the generated code
└── code/              # Complete working implementation
    ├── contracts/     # Rust smart contracts
    ├── frontend/      # React/Next.js UI
    └── tests/         # Test suites
```

**Every tutorial starts with a plan.** See [PLAN_REVIEW.md](PLAN_REVIEW.md) for the process.

## Available NEAR Skills

| Skill | Purpose | When to Use |
|-------|---------|-------------|
| **near-smart-contracts** | Rust contract development | Writing/reviewing smart contracts, security, optimization |
| **near-api-js** | JavaScript NEAR interaction | Low-level transaction building, Node.js scripts |
| **near-kit** | TypeScript NEAR SDK | Type-safe contracts, React apps, testing |
| **near-connect** | Wallet integration | Multi-wallet support, transaction signing |
| **near-connect-hooks** | React wallet hooks | React/Next.js wallet integration |
| **near-intents** | Cross-chain swaps | Token swaps across EVM, Solana, NEAR, TON, etc. |
| **near-ai** | AI agent development | Building AI-powered dApps, agent workflows |

## Requirements

- **Node.js 18+** (for frontend and testing)
- **Rust 1.70+** (for smart contracts)
- **NEAR CLI** (for deployment)
- **AI Assistant** (Claude, ChatGPT, Cursor, etc.) with skill support

Install NEAR CLI:
```bash
npm install -g near-cli-rs
```

Create testnet account:
```bash
near account create-account fund-myself my-account.testnet '1 NEAR' \
  autogenerate-new-keypair save-to-keychain network-config testnet create
```

## How Skills Work

Skills are structured knowledge files that give AI assistants deep expertise in specific domains. When you load a NEAR skill:

1. The AI gets access to:
   - API references and patterns
   - Security best practices
   - Code examples and anti-patterns
   - Chain-specific optimizations

2. You can prompt naturally:
   - "Build a fungible token contract"
   - "Add a swap widget using NEAR Intents"
   - "Create a DAO voting system"

3. The AI generates production-ready code using the skill knowledge

## Tips for Best Results

### 🎯 Be Specific
Instead of: *"Build a token"*  
Try: *"Build a NEP-141 fungible token with minting, burning, and transfer hooks"*

### 📚 Load the Right Skills
Check each tutorial's README for which skills to load. Loading irrelevant skills adds noise.

### 🔄 Iterate Incrementally
Start with the basic prompts, get working code, then prompt for enhancements:
- "Add admin controls"
- "Optimize gas usage"
- "Add integration tests"

### 🧪 Test Early
Generated code includes tests. Run them frequently:
```bash
cargo test  # Rust tests
npm test    # JS/TS tests
```

### 🛡️ Review Security
AI-generated contracts should be reviewed for security, especially:
- Access control
- Reentrancy protection
- Storage validation
- Arithmetic overflow

## Common Patterns

### Pattern 1: Contract + Frontend
Most tutorials follow this structure:
1. Prompt: Generate smart contract
2. Prompt: Add tests
3. Prompt: Create React frontend
4. Prompt: Add wallet integration

### Pattern 2: View-Only dApp
For dashboards and explorers:
1. Prompt: Set up NEAR provider (near-kit)
2. Prompt: Fetch on-chain data
3. Prompt: Display in React UI

### Pattern 3: Cross-Chain Features
For swaps and bridges:
1. Prompt: Integrate NEAR Intents
2. Prompt: Build swap UI
3. Prompt: Handle deposits and status

## Troubleshooting

### "Skill not found"
Ensure skills are installed in the correct directory. See [SKILLS-SETUP.md](SKILLS-SETUP.md).

### "Generated code doesn't compile"
1. Check that all dependencies are installed
2. Verify Rust/Node versions match requirements
3. Try prompting: *"Fix compilation errors"*

### "Wallet connection fails"
1. Check network configuration (testnet vs mainnet)
2. Verify wallet selector setup in frontend
3. See tutorial 04 for working wallet integration

### "Contract deployment fails"
1. Ensure testnet account has funds
2. Check NEAR CLI is configured: `near account list-keys`
3. Verify contract builds: `cargo build --target wasm32-unknown-unknown --release`

## Contributing

We welcome contributions! To add a tutorial:

1. Follow the existing structure:
   - README.md (overview)
   - PROMPT.md (exact prompts)
   - WALKTHROUGH.md (explanations)
   - code/ (working implementation)

2. Test all prompts with a fresh AI session

3. Ensure code:
   - Compiles without errors
   - Passes all tests
   - Deploys to testnet
   - Uses testnet configurations

4. Submit a PR with:
   - Tutorial files
   - Update to main README.md table
   - Screenshots/demo (optional but encouraged)

### Tutorial Quality Checklist

- [ ] Prompts are 3-5 max, copy-paste ready
- [ ] Code compiles and tests pass
- [ ] Deployable to testnet
- [ ] README explains what's being built
- [ ] WALKTHROUGH explains how it works
- [ ] Uses appropriate skills
- [ ] Follows NEAR best practices

## Resources

- **NEAR Docs**: https://docs.near.org
- **NEAR Examples**: https://github.com/near-examples
- **Skills Repository**: https://clawdhub.com
- **NEAR DevHub**: https://devhub.near.org
- **NEAR AI**: https://docs.near.ai

## Community

- **Discord**: https://near.chat
- **Telegram**: https://t.me/neardev
- **DevHub**: https://devhub.near.org

## License

MIT License - see [LICENSE](LICENSE) for details.

Individual code examples may have different licenses as specified in their directories.

---

**Built with ❤️ for the NEAR developer community**

*Powered by NEAR AI Skills - making blockchain development accessible to everyone*
