# @ikenga/pkg-engine-gemini

Stub engine adapter for the [Google Gemini CLI](https://github.com/google-gemini/gemini-cli). Lets the Ikenga shell **recognise** Gemini as an installable engine (manifest declares `shell.execute: ["gemini"]` so detection works) without yet routing actual prompts through it.

| | |
|---|---|
| Pkg id | `com.ikenga.engine-gemini` |
| Kind | `engine` |
| Status | Stub — `startSession` throws `EngineNotImplementedError` |
| Requires | `gemini` on `$PATH` |

## What works

- Discovery: the kernel can load the manifest and register `agentId: gemini`.
- Onboarding: the wizard reads `engine.onboarding` for `authCommand` and `docsUrl`.
- Capability introspection: every flag is `false`, so consumers reasoning about features won't promise the user something this stub can't deliver.

## What doesn't

Everything else. `startSession`, `stream`, `registerMcpServer`, `unregisterMcpServer`, and every ACP method throw `EngineNotImplementedError` carrying:

- `engineId`: `com.ikenga.engine-gemini`
- `docsUrl`: link to `CONTRIBUTING.md` in this repo

`healthCheck` returns `{ ok: false, reason }` instead of throwing so the kernel can surface the gap without a crash.

## Implementing for real

Use [`@ikenga/pkg-engine-claude-code`](../engine-claude-code) as the working reference. The pattern:

1. The shell owns a `HostBridge` (legacy) and `AcpHost` (ACP) wired to its own Tauri commands.
2. The adapter receives that bridge in its factory and delegates wire calls — it never imports `@tauri-apps/*` directly.
3. Replace the `EngineNotImplementedError` throws in `src/index.ts` and `src/acp-engine.ts` with calls into the bridge.
4. Flip the relevant `engine.capabilities` flags in `manifest.json` (and mirror in `src/index.ts:metadata`) as features come online.

See `CONTRIBUTING.md` (TBD) for the contribution flow.

## License

Apache-2.0 — engine adapters are public surface per [ADR-008](../../docs/adr/008-private-vs-public-boundary.md).
