import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EngineNotImplementedError } from '@ikenga/contract/engine';
import { GeminiEngine, createEngine } from './index.js';
import { createAcpEngine } from './acp-engine.js';

const ENGINE_ID = 'com.ikenga.engine-gemini';

// Minimal HostBridge stub. Methods are never invoked because every Engine
// surface throws before reaching them.
const noopHost = {
	spawn: async () => {},
	send: async () => {},
	kill: async () => {},
	listen: () => ({
		[Symbol.asyncIterator]() {
			return { next: async () => ({ value: undefined, done: true }) };
		},
	}),
	registerMcp: async () => {},
	unregisterMcp: async () => {},
} as const;

test('startSession throws EngineNotImplementedError with engineId + docsUrl', async () => {
	const engine = new GeminiEngine(noopHost as never);
	try {
		await engine.startSession({});
		assert.fail('startSession should have thrown');
	} catch (err) {
		assert.ok(err instanceof EngineNotImplementedError);
		assert.equal(err.engineId, ENGINE_ID);
		assert.ok(err.docsUrl);
		assert.ok((err.docsUrl as string).length > 0);
	}
});

test('createEngine factory returns an Engine that throws on startSession', async () => {
	const engine = createEngine(noopHost as never);
	await assert.rejects(
		() => engine.startSession({}),
		(err: unknown) =>
			err instanceof EngineNotImplementedError &&
			err.engineId === ENGINE_ID,
	);
});

test('healthCheck reports not-ok with a reason rather than throwing', async () => {
	const engine = new GeminiEngine(noopHost as never);
	const result = await engine.healthCheck();
	assert.equal(result.ok, false);
	assert.ok(result.reason);
});

test('metadata advertises every capability as false', () => {
	const engine = new GeminiEngine(noopHost as never);
	for (const value of Object.values(engine.metadata.capabilities)) {
		assert.equal(value, false);
	}
});

test('createAcpEngine returns a stub whose methods throw', () => {
	const acp = createAcpEngine({} as never);
	assert.throws(
		() => acp.initialize({} as never),
		(err: unknown) =>
			err instanceof EngineNotImplementedError &&
			err.engineId === ENGINE_ID,
	);
});
