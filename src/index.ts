/**
 * Gemini engine adapter — stub.
 *
 * Surfaces the Google Gemini CLI to Ikenga's engine kernel as a recognised
 * agent (manifest declares `shell.execute: ["gemini"]` so detection works)
 * but does not yet implement the wire protocol. Every entry point throws
 * `EngineNotImplementedError` with a `docsUrl` pointing at the package's
 * CONTRIBUTING.md so the shell can render a "help us implement this" hint
 * instead of a generic crash.
 *
 * To wire a real implementation, mirror `engine-claude-code/src/index.ts`:
 * a `HostBridge` brokering Tauri commands, a long-lived child process per
 * session, and a stream-shaped event channel.
 */

import {
	EngineNotImplementedError,
	type Engine,
	type EngineEvent,
	type EngineMetadata,
	type HostBridge,
	type McpServerSpec,
	type Session,
	type SessionOpts,
} from '@ikenga/contract/engine';

const ID = 'com.ikenga.engine-gemini';
const VERSION = '0.0.1';
const DOCS_URL =
	'https://github.com/royalti-io/ikenga-pkg-engine-gemini/blob/main/CONTRIBUTING.md';

export class GeminiEngine implements Engine {
	readonly id = ID;
	readonly version = VERSION;

	readonly metadata: EngineMetadata = {
		agentId: 'gemini',
		display: 'Gemini',
		capabilities: {
			streaming: false,
			toolUse: false,
			thinking: false,
			artifacts: false,
			fileAttachments: false,
			imageInput: false,
			slashCommands: false,
			modelSwitching: false,
			promptCaching: false,
			agenticTools: false,
			mcp: false,
			sessionResume: false,
		},
		onboarding: {
			requiredVaultKeys: [],
			requiredEnvVars: [],
			authCommand: 'gemini login',
			docsUrl: DOCS_URL,
		},
	};

	// host is retained for parity with the real adapter shape so a follow-up
	// implementation can drop in without changing the public ctor surface.
	constructor(private readonly host: HostBridge) {
		void this.host;
	}

	async startSession(_opts: SessionOpts): Promise<Session> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	stream(_session: Session, _input: string): AsyncIterable<EngineEvent> {
		// Defensive: startSession throws so callers should never reach here,
		// but a misbehaving caller passing a fabricated Session shouldn't get
		// a silent no-op.
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	async registerMcpServer(_spec: McpServerSpec): Promise<void> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	async unregisterMcpServer(_id: string): Promise<void> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	async healthCheck(): Promise<{ ok: boolean; reason?: string }> {
		return {
			ok: false,
			reason: `Engine ${ID} is not implemented yet. See ${DOCS_URL}`,
		};
	}
}

export function createEngine(host: HostBridge): Engine {
	return new GeminiEngine(host);
}

export default createEngine;

export { createAcpEngine } from './acp-engine.js';
export type { AcpHost, AcpUnlisten } from './acp-engine.js';
