# Contributing

## Setup

```bash
git clone https://github.com/chowan2/ux-autopilot.git
cd ux-autopilot
npm install
```

Copy `.env.example` to `.env` and add your `ANTHROPIC_API_KEY`.

## Running locally

```bash
npm start -- --project=_template --task=_template
```

## Project structure

- `agent.ts` — entry point and pipeline orchestrator
- `lib/` — context loading, step detection, human prompts
- `agents/` — system prompts for each agent
- `skills/` — how-to guides injected into agent prompts
- `projects/` — user projects (not committed)

## How to contribute

1. Fork the repo and create a branch: `git checkout -b my-change`
2. Make your change
3. Open a PR with a clear description of what changed and why

## What's welcome

- Bug fixes
- New skills (add a folder under `skills/` with a `SKILL.md`)
- Agent prompt improvements
- New project templates under `projects/`

## What to avoid

- Changes to `projects/` — these are user-generated, not part of the framework
- Breaking changes to the `SessionContext` interface without updating all consumers
