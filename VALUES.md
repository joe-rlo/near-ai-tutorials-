# VALUES.md — Design Principles

These values guide every tutorial, prompt, and line of code in this repository. They should be loaded alongside skills before any implementation work begins.

## Core Values

### 1. Simple Over Complex
Prefer the simplest solution that works. If a feature can be built with fewer abstractions, do that. Complexity is a cost — justify it or cut it.

### 2. Minimal API Surface
Expose the smallest possible interface. Every public method, endpoint, or prop is a commitment. Start with less; add more only when real usage demands it.

### 3. Working Over Perfect
Ship something that runs. A deployed contract with 3 methods beats a theoretical one with 30. Iterate from working code, not from architecture diagrams.

### 4. Read the Prompt, Not the Mind
Tutorials should produce predictable, reproducible output. Prompts are explicit about what to build, what to skip, and what tradeoffs to make. No ambiguity.

### 5. Secure by Default
Storage checks, access control, and input validation are not optional extras. They ship in v1 or they don't ship. Security is a value, not a feature.

### 6. Testnet First
Everything targets testnet by default. Mainnet is a deployment decision, not a development one. Tutorials never hardcode mainnet configs.

### 7. Small Files, Clear Names
One component per file. Descriptive names over clever ones. A new developer should understand the project structure from `ls` alone.

### 8. Standards Over Invention
Use NEP standards (NEP-141, NEP-171, NEP-145, etc.) before rolling custom implementations. Standards are tested, documented, and understood by the ecosystem.

### 9. Prompt-Friendly Architecture
Code should be structured so AI assistants can reason about it. Flat is better than nested. Explicit is better than implicit. Comments explain *why*, not *what*.

### 10. Teach by Building
Every tutorial exists to teach something real. If the developer wouldn't build this in production, it doesn't belong here. No toy examples.

---

## Applying These Values

### Before Implementation
Review your plan against these values:
- [ ] Is this the simplest approach?
- [ ] Are we exposing only what's necessary?
- [ ] Does it work end-to-end on testnet?
- [ ] Are NEP standards used where applicable?
- [ ] Is the code organized for readability?
- [ ] Are security patterns included from the start?

### During Code Review
Every PR should demonstrate:
- [ ] Adherence to the values above
- [ ] A clear plan (in the PR description)
- [ ] Working code, not theoretical designs
- [ ] Tests that prove it works

### When in Doubt
Ask: "Would a developer with 6 months of experience understand this in 10 minutes?" If not, simplify.
