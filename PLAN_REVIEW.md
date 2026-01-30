# PLAN_REVIEW.md — Plan Review Process

Every tutorial and PR starts with a plan. Code comes second.

## Why Plan First?

AI can generate code fast. That's the problem. Without a plan, you get working code that solves the wrong problem, violates project values, or introduces unnecessary complexity. The plan is the checkpoint.

## Plan Template

Before writing any code, create a plan that covers:

```markdown
## Plan: [Tutorial/Feature Name]

### What We're Building
One paragraph. What does this do? Who is it for?

### Skills Used
- skill-name: why it's needed

### Architecture
- Contract(s): what they do, key methods
- Frontend: components, data flow
- External dependencies: APIs, services

### API Surface
List every public method/endpoint/component. If the list is long, the design is wrong.

### Security Considerations
- Access control approach
- Storage/deposit handling
- Input validation strategy

### Values Check
- [ ] Simplest approach for the use case
- [ ] Minimal API surface (justify each public method)
- [ ] NEP standards used where applicable
- [ ] Testnet-first configuration
- [ ] Small files, clear names
- [ ] Secure by default

### Open Questions
Things to resolve before implementation.
```

## How to Use

### For New Tutorials
1. Write the plan in `tutorials/XX-name/PLAN.md`
2. Review against VALUES.md
3. Get feedback (or self-review with the values checklist)
4. Only then write PROMPT.md and code

### For PRs
1. PR description must include the plan (or link to PLAN.md)
2. Reviewer checks plan against VALUES.md before reviewing code
3. If the plan doesn't pass values review, code review is blocked

### AI-Assisted Plan Review
Load VALUES.md alongside your skills, then use this prompt before implementation:

```
Review this plan against the project values in VALUES.md:

[paste your plan]

Check for:
1. Unnecessary complexity — can anything be simplified?
2. API surface bloat — are all public methods justified?
3. Missing security patterns
4. Standards compliance (NEP standards)
5. Testnet configuration
6. File organization clarity

Flag any violations and suggest alternatives.
```

This creates a "values gate" — a lightweight review that catches design issues before any code is written.

## Plan Review Checklist

For reviewers (human or AI):

- [ ] **Clear scope**: Is it obvious what's being built and what's NOT?
- [ ] **Values-aligned**: Does the plan pass all VALUES.md checks?
- [ ] **Right skills**: Are the chosen skills appropriate? Any missing?
- [ ] **Minimal surface**: Can any public method be removed or combined?
- [ ] **Security-first**: Are security patterns planned, not bolted on?
- [ ] **Teachable**: Will a developer learn something real from this?
- [ ] **Buildable**: Can the plan be executed in 3-5 prompts?
