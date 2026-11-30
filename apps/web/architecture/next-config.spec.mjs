import { describe, expect, it } from 'vitest';
import nextConfig from '../next.config.mjs';

describe('next.config.mjs', () => {
  // The repository rules live in the root AGENTS.md. Left on (the default),
  // `next dev` writes `apps/web/AGENTS.md` whenever it detects an AI agent.
  it('keeps the agent file generation of next dev turned off', () => {
    expect(nextConfig.agentRules).toBe(false);
  });
});
