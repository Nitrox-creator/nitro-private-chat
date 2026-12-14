import { afterEach, describe, expect, it, vi } from 'vitest';
import { embeddings, llamaServer, requireDeepInfra } from '@/lib/nitro/provider.server';
import { EMBEDDING_DIMENSIONS, EMBEDDING_MODEL } from '@/lib/nitro/config';

afterEach(() => {
 vi.unstubAllGlobals();
 vi.unstubAllEnvs();
});

function configureDeepInfra() {
 vi.stubEnv('LOVABLE_API_KEY', 'test-gateway-key');
 vi.stubEnv('UDC_DEEPINFRA_API_KEY', 'test-connection-key');
}

describe('DeepInfra provider', () => {
 it('blocks generation before any network call when the connector is not configured', async () => {
  vi.stubEnv('LOVABLE_API_KEY', '');
  vi.stubEnv('UDC_DEEPINFRA_API_KEY', '');
  const fetchSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);
  expect(() => requireDeepInfra()).toThrow('DeepInfra n’est pas configuré');
  await expect(llamaServer({ messages: [] })).rejects.toThrow('DeepInfra n’est pas configuré');
  expect(fetchSpy).not.toHaveBeenCalled();
 });

 it('uses the DeepInfra chat endpoint with server-side connector credentials', async () => {
  configureDeepInfra();
  const fetchSpy = vi.fn().mockResolvedValue(new Response('data: [DONE]\n'));
  vi.stubGlobal('fetch', fetchSpy);
  await llamaServer({ model: 'meta-llama/Llama-3.3-70B-Instruct-Turbo', messages: [] });
  const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
  expect(url).toBe('https://connector-gateway.lovable.dev/udc_deepinfra/v1/openai/chat/completions');
  expect(init.headers).toMatchObject({ Authorization: 'Bearer test-gateway-key', 'X-Connection-Api-Key': 'test-connection-key' });
 });

 it('uses the Qwen model and validates 4096-dimensional document vectors', async () => {
  configureDeepInfra();
  const vector = Array.from({ length: EMBEDDING_DIMENSIONS }, () => 0.1);
  const fetchSpy = vi.fn().mockResolvedValue(Response.json({ data: [{ index: 0, embedding: vector }] }));
  vi.stubGlobal('fetch', fetchSpy);
  await expect(embeddings(['Document de test'])).resolves.toEqual([vector]);
  const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
  expect(url).toContain('/v1/openai/embeddings');
  expect(JSON.parse(String(init.body))).toMatchObject({ model: EMBEDDING_MODEL, input: ['Document de test'] });
 });

 it('surfaces an insufficient DeepInfra balance instead of fabricating a response', async () => {
  configureDeepInfra();
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ error: { message: 'You need positive balance to do inference.' } }, { status: 402 })));
  await expect(llamaServer({ messages: [] })).rejects.toThrow('DeepInfra (402)');
 });
});
