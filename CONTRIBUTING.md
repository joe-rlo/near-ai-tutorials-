# Contributing to NEAR AI Tutorials

Thank you for your interest in contributing! This guide will help you add high-quality tutorials.

## Tutorial Quality Standards

Every tutorial must include:

- ✅ **README.md** - Overview, skills, features, time estimate
- ✅ **PROMPT.md** - 3-5 exact, copy-paste ready prompts
- ✅ **WALKTHROUGH.md** - Code explanation and key concepts
- ✅ **code/** - Complete, working implementation

## Adding a New Tutorial

### 1. Choose a Topic

Good tutorial topics:
- Solve a real problem developers face
- Demonstrate unique NEAR features
- Use appropriate AI skills
- Have clear learning objectives

### 2. Structure Your Tutorial

```
tutorials/XX-tutorial-name/
├── README.md           # What, why, skills needed
├── PROMPT.md          # Exact prompts (3-5 max)
├── WALKTHROUGH.md     # How it works
└── code/              # Complete implementation
    ├── contracts/     # Rust contracts (if needed)
    ├── frontend/      # React app (if applicable)
    ├── deploy.sh      # Deployment script
    └── README.md      # Setup and usage
```

### 3. Write Effective Prompts

**Good prompt:**
```
Using near-smart-contracts, create a NEP-141 fungible token with:
1. Minting and burning
2. Transfer with memo
3. Storage deposit management
4. Owner-only minting
Include Cargo.toml and comprehensive tests.
```

**Bad prompt:**
```
Create a token contract
```

**Why?** Good prompts are specific, mention which skill to use, list exact features, and request complete code.

### 4. Test Your Prompts

Before submitting:

1. **Fresh AI session** - Start a new conversation
2. **Load skills** - Only the ones listed in your tutorial
3. **Run each prompt** - Copy-paste exactly as written
4. **Verify output** - Code should compile and work
5. **Test deployment** - Deploy to testnet and verify functionality

### 5. Write the Walkthrough

Explain:
- **Architecture** - How components fit together
- **Key concepts** - What developers need to understand
- **Code deep-dive** - Why certain patterns are used
- **Security** - Important safety considerations
- **Common pitfalls** - Mistakes to avoid

Use code snippets with explanations.

### 6. Create Working Code

Your code must:
- ✅ Compile without errors
- ✅ Pass all tests
- ✅ Deploy to testnet successfully
- ✅ Include all dependencies (package.json, Cargo.toml)
- ✅ Have deployment scripts
- ✅ Use testnet configurations (never mainnet)

### 7. Submit Pull Request

1. Fork the repository
2. Create branch: `tutorial/your-tutorial-name`
3. Add your tutorial directory
4. Update main README.md table
5. Test everything one more time
6. Open PR with description:
   - What the tutorial teaches
   - Skills used
   - Any prerequisites
   - Screenshots/demo (optional)

## Tutorial Checklist

Before submitting, verify:

- [ ] README.md explains what's being built
- [ ] Skills listed are accurate and necessary
- [ ] Time estimate is realistic
- [ ] PROMPT.md has 3-5 clear prompts
- [ ] Prompts mention which skills to use
- [ ] Prompts are copy-paste ready
- [ ] WALKTHROUGH.md explains the code
- [ ] Code compiles and tests pass
- [ ] Deployment script works on testnet
- [ ] Frontend (if applicable) runs locally
- [ ] All dependencies listed
- [ ] No mainnet configurations
- [ ] No private keys or secrets
- [ ] Follows existing tutorial structure

## Code Style

### Rust Contracts

```rust
// Use NEAR SDK conventions
#[near_bindgen]
impl Contract {
    // Document public methods
    /// Transfers tokens to another account
    pub fn transfer(&mut self, receiver: AccountId, amount: U128) {
        // Implementation
    }
}
```

### TypeScript/React

```typescript
// Use TypeScript for type safety
interface TokenMetadata {
  name: string;
  symbol: string;
  decimals: number;
}

// Functional components with hooks
export default function Component() {
  const { signedAccountId } = useNearWallet();
  // ...
}
```

## Documentation Guidelines

### README.md Template

```markdown
# Tutorial XX: Title

Brief description of what you'll build.

## What You'll Build

- Feature 1
- Feature 2
- Feature 3

## Skills Required

- ✅ skill-name-1
- ✅ skill-name-2

## Features

List of capabilities

## Time to Complete

X-Y minutes (N prompts)
```

### PROMPT.md Template

```markdown
# Tutorial Title Prompts

**Required Skills**: `skill1`, `skill2`

## Prompt 1: Brief Description

\```
Detailed prompt that mentions:
- Which skill to use
- What to build
- Specific features
- What to include (tests, configs, etc.)
\```

## Prompt 2: Next Step

...
```

### WALKTHROUGH.md Template

```markdown
# Tutorial Title Walkthrough

## Architecture

Diagram or description

## Key Concepts

### Concept 1

Explanation with code snippets

### Concept 2

...

## Security Considerations

Important safety patterns

## Common Pitfalls

What to avoid
```

## Need Help?

- **Questions**: Open a GitHub issue
- **Discussion**: Join NEAR Discord #dev-support
- **Examples**: Look at existing tutorials
- **Standards**: Check NEP specifications

## Review Process

PRs are reviewed for:

1. **Completeness** - All required files present
2. **Quality** - Code works, prompts are effective
3. **Accuracy** - Information is correct
4. **Consistency** - Follows repository style
5. **Value** - Teaches something useful

Reviewers may request changes. Please be responsive!

## Recognition

Contributors will be:
- Listed in tutorial metadata
- Mentioned in release notes
- Eligible for NEAR DevRel rewards (if applicable)

Thank you for helping make NEAR development more accessible! 🚀
