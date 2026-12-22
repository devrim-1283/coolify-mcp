/**
 * A write whose body makes it destructive must arrive through the destructive
 * door, even when destructive operations are allowed. The transport alone
 * would let it through either door then, and execute_write_operation carries no
 * destructiveHint, so a host that auto-approves writes would never ask.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { configureTransport } from '../src/http/client.js';
import { ALL_TOOLS } from '../src/tools/register.js';
import type { Connection, ConnectionRegistry, ServerConfig, ToolDef } from '../src/types.js';

const TOKEN = '13|abcdefghijklmnopqrstuvwxyz0123456789ABCD';

function makeConfig(): ServerConfig {
  const connection: Connection = {
    name: 'prod',
    baseUrl: 'https://coolify.example.com',
    readOnly: false,
    allowDestructive: true,
    timeoutMs: 5_000,
    insecureTLS: false,
    resolveToken: async () => TOKEN,
  };
  const registry: ConnectionRegistry = {
    connections: new Map([[connection.name, connection]]),
    defaultName: connection.name,
    source: 'env',
    shadowed: [],
  };
  return { registry, allowDestructive: true, readOnly: false, logLevel: 'error' };
}

function tool(name: string): ToolDef {
  const found = ALL_TOOLS.find((candidate) => candidate.name === name);
  if (!found) throw new Error(`no tool ${name}`);
  return found;
}

function updateArgs(body: Record<string, unknown>): Record<string, unknown> {
  return {
    operation_id: 'update-application-by-uuid',
    path_params: { uuid: 'app-1' },
    body,
  };
}

let fetchSpy: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchSpy = vi.fn(
    async () =>
      new Response('{"uuid":"app-1"}', {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
  );
  vi.stubGlobal('fetch', fetchSpy);
  configureTransport({});
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('turning fork approval off', () => {
  const off = { is_pr_deployments_public_approval_required: false };

  it('is refused by execute_write_operation', async () => {
    const result = await tool('execute_write_operation').handler(updateArgs(off), makeConfig(), {});

    expect(result.isError).toBe(true);
    expect(JSON.stringify(result)).toContain('execute_destructive_operation');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('runs through execute_destructive_operation', async () => {
    const result = await tool('execute_destructive_operation').handler(
      updateArgs(off),
      makeConfig(),
      {},
    );

    expect(result.isError).not.toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

describe('an ordinary application update', () => {
  it('stays a write', async () => {
    const result = await tool('execute_write_operation').handler(
      updateArgs({ name: 'renamed' }),
      makeConfig(),
      {},
    );

    expect(result.isError).not.toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('is not accepted by the destructive door', async () => {
    const result = await tool('execute_destructive_operation').handler(
      updateArgs({ name: 'renamed' }),
      makeConfig(),
      {},
    );

    expect(result.isError).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
