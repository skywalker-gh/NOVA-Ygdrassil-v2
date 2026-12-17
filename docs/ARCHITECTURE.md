# NOVA // Ygdrassil — Architecture

> Roots = memory. Trunk = shared context. Branches = agents.
> Gardener = the human.

NOVA is a local-first multi-agent ecosystem. Specialized AI agents
collaborate through a shared project memory, work on isolated Git
branches, and every merge only becomes valid through human approval.

## The tree

| Part of the tree | In the system | Code |
|---|---|---|
| Roots | Project memory, opt-in user profile | `nova-memory.js`, `context/` |
| Trunk | Shared context every agent reads | `context/PROJECT_CONTEXT.md` |
| Branches | Specialized agents, one writer per task | `agents/`, `nova-workflow.js` |
| Leaves / orbs | Provider fan-out (Meta, OpenAI, xAI, Anthropic, Google) | `nova-chat.js` |
| Gardener | Human Authority approval before every merge | `nova-workflow.js` |
| Bark / gate | Token-guarded local bridge, loopback CORS | `muse-spark-bridge.js` |
| Crown | V6 workspace UI with honest status lamps | `index.html` |

## Principles

1. **Human Authority.** No agent merges its own work. The approval diff
   includes untracked files, and a merge commits only the exact file
   list the human approved.
2. **Honest status.** A lamp is green only when the provider really
   answered. No fake green.
3. **Privacy by default.** The user profile is opt-in
   (`NOVA_INCLUDE_USER_PROFILE=1`, default off) and is never sent to
   providers by default. No personal documents in the repo.
4. **Keys stay home.** Provider keys live in the server `.env`;
   browser keys, if entered, stay in `sessionStorage` only.
5. **Local-first.** The bridge refuses to start without
   `NOVA_BRIDGE_TOKEN` and binds to loopback.

## Flow of a task

1. The gardener describes a task.
2. The workflow creates an isolated Git branch per writing agent.
3. Reviewer agents run read-only / plan-mode; writers run sandboxed.
4. The gardener sees the full diff (including new files) and decides:
   YES / NO / INFO.
5. Only on YES does the merge happen — with exactly the approved files.
