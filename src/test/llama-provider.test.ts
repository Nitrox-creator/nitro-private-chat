import { afterEach, describe, expect, it, vi } from 'vitest';
import { embeddings, llamaServer, requireLlamaServer } from '@/lib/nitro/provider.server';
import { LLAMA_SETUP_MESSAGE } from '@/lib/nitro/config';

afterEach(() => vi.unstubAllGlobals());

describe('Dedicated Llama server migration', () => {
  it('blocks generation without calling OpenRouter or another provider', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    await expect(llamaServer({ messages: [{ role: 'user', content: 'Bonjour' }] })).rejects.toThrow(LLAMA_SETUP_MESSAGE);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('blocks document indexing without sending private text to OpenRouter', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    await expect(embeddings(['Document privé'])).rejects.toThrow(LLAMA_SETUP_MESSAGE);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('requires a connected server before acquiring generation locks or changing vectors', () => {
    expect(() => requireLlamaServer()).toThrow(LLAMA_SETUP_MESSAGE);
  });
});