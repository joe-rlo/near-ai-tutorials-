# Contributing

## The Process

1. **Read [VALUES.md](VALUES.md)** — non-negotiable
2. **Write a plan** — see [PLAN_REVIEW.md](PLAN_REVIEW.md) for the template
3. **Review plan against values** — use the AI values-check prompt or self-review
4. **Build it** — write prompts, generate code, test
5. **PR with plan** — every PR description includes the plan

## Adding a Tutorial

### Structure
```
tutorials/XX-name/
├── README.md           # Overview, skills needed, difficulty, time estimate
├── PLAN.md            # Architecture + values review
├── PROMPT.md          # 3-5 exact prompts, copy-paste ready
├── WALKTHROUGH.md     # Code explanation + patterns
└── code/              # Complete working implementation
```

### Requirements

- [ ] PLAN.md reviewed against VALUES.md
- [ ] Prompts are 3-5 max, explicit, no ambiguity
- [ ] Code compiles and tests pass
- [ ] Deploys to testnet
- [ ] Uses skills from [near/agent-skills](https://github.com/near/agent-skills)
- [ ] Simple over complex — justify every abstraction
- [ ] Minimal API surface — justify every public method
- [ ] Secure by default — access control, validation, storage checks
- [ ] NEP standards where applicable
- [ ] A developer with 6 months experience can follow it in 10 minutes

### PR Template

```markdown
## Plan

[Paste your PLAN.md or link to it]

## Values Check

- [ ] Simplest approach for the use case
- [ ] Minimal API surface
- [ ] NEP standards used where applicable
- [ ] Testnet-first
- [ ] Secure by default
- [ ] Teaches something real

## What Changed

[Brief description]

## Testing

[How you verified it works]
```

## Improving Existing Tutorials

Same rules apply. Even small changes get a values check. If you're simplifying something — great, that's a value we care about.
