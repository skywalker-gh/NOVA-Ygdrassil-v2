# NOVA // Ygdrassil — Roadmap

## Done (v2, December 2026)

- [x] Deep code audit of the original hackathon edition
- [x] Privacy-clean repaired edition published (no personal files/secrets)
- [x] Mandatory bridge auth, loopback CORS, rate limits
- [x] Provider keys out of `localStorage`, Gemini key via header
- [x] Human Authority diff includes untracked files; merge = approved list only
- [x] CLI sandboxing (Codex / Gemini reviewer vs. writer)
- [x] Root tests 49/49, connector-v3 32 pass / 2 skipped
- [x] MIT License, original brand banner in README

## Next roots

- [ ] CI workflow file (`.github/workflows/ci.yml`) — prepared locally,
      needs the GitHub App's Workflows permission to push
- [ ] Live provider verification on the gardener's machine (real keys,
      real answers, honest lamps)
- [ ] Ship the UI assets (`/prework/*`, `/grafik/*`, `/nova-sounds/*`)
      or remove the references so nothing 404s
- [ ] Split the `index.html` monolith into modules
- [ ] History cleanup of the original repo (personal files still in
      old Git history) or set the original to private

## Vision

One tree, many agents, one human gardener. Memory that belongs to the
human, agents that propose, and a gardener who decides.
