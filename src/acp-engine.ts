/**
 * ACP-shaped Gemini engine adapter — stub.
 *
 * Mirrors `engine-claude-code/src/acp-engine.ts` in shape but every method
 * throws `EngineNotImplementedError`. Once a real implementation lands, the
 * host bridge wiring should be lifted from the Claude Code adapter as the
 * working reference.
 */

import {
	EngineNotImplementedError,
	type AcpEngine,
	type AcpForkOpts,
	type AcpForkResult,
	type AcpInitializeRequest,
	type AcpInitializeResponse,
	type AcpLoadSessionResponse,
	type AcpNewSessionRequest,
	type AcpNewSessionResponse,
	type AcpNotifyPayload,
	type AcpPermissionRequestEnvelope,
	type AcpPromptRequest,
	type AcpPromptResponse,
	type AcpRequestPermissionResponse,
	type AcpSessionModeId,
	type AcpSessionNotification,
	type AcpSessionUpdate,
} from '@ikenga/contract/engine';

const ID = 'com.ikenga.engine-gemini';
const DOCS_URL =
	'https://github.com/royalti-io/ikenga-pkg-engine-gemini/blob/main/CONTRIBUTING.md';

export type AcpUnlisten = () => void;

export interface AcpHost {
	initialize(req: AcpInitializeRequest): Promise<AcpInitializeResponse>;
	newSession(req: AcpNewSessionRequest): Promise<AcpNewSessionResponse>;
	prompt(req: AcpPromptRequest): Promise<AcpPromptResponse>;
	cancel(sessionId: string): Promise<void>;
	setMode(sessionId: string, modeId: AcpSessionModeId): Promise<void>;
	loadSession(sessionId: string): Promise<AcpLoadSessionResponse>;
	forkSession(
		sourceSessionId: string,
		opts?: AcpForkOpts,
	): Promise<AcpForkResult>;
	listenSession(
		sessionId: string,
		onUpdate: (notification: AcpSessionNotification) => void,
	): Promise<AcpUnlisten>;
	listenPermissionRequests(
		sessionId: string,
		onRequest: (envelope: AcpPermissionRequestEnvelope) => void,
	): Promise<AcpUnlisten>;
	respondPermission(
		requestId: string,
		response: AcpRequestPermissionResponse,
	): Promise<void>;
	listenNotify(
		callback: (payload: AcpNotifyPayload) => void,
	): Promise<AcpUnlisten>;
}

class GeminiAcpEngine implements AcpEngine {
	constructor(private readonly host: AcpHost) {
		void this.host;
	}

	initialize(_req: AcpInitializeRequest): Promise<AcpInitializeResponse> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	newSession(_req: AcpNewSessionRequest): Promise<AcpNewSessionResponse> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	prompt(_req: AcpPromptRequest): Promise<AcpPromptResponse> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	cancel(_sessionId: string): Promise<void> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	setMode(_sessionId: string, _modeId: AcpSessionModeId): Promise<void> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	loadSession(_sessionId: string): Promise<AcpLoadSessionResponse> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	forkSession(
		_sourceSessionId: string,
		_opts?: AcpForkOpts,
	): Promise<AcpForkResult> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	onSessionUpdate(
		_sessionId: string,
		_callback: (update: AcpSessionUpdate) => void,
	): () => void {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	onPermissionRequest(
		_sessionId: string,
		_callback: (envelope: AcpPermissionRequestEnvelope) => void,
	): () => void {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	respondPermission(
		_requestId: string,
		_response: AcpRequestPermissionResponse,
	): Promise<void> {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}

	onNotify(_callback: (payload: AcpNotifyPayload) => void): () => void {
		throw new EngineNotImplementedError(ID, { docsUrl: DOCS_URL });
	}
}

export function createAcpEngine(host: AcpHost): AcpEngine {
	return new GeminiAcpEngine(host);
}
