import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { EMBEDDING_DIMENSIONS, EMBEDDING_MODEL } from './config';

const DEEPINFRA_GATEWAY = 'https://connector-gateway.lovable.dev/udc_deepinfra';

export async function authenticatedClient(request: Request) {
 const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY']; const auth = request.headers.get('Authorization');
 if (!url || !key) throw new Error('Le service de comptes est indisponible.');
 if (!auth?.startsWith('Bearer ')) throw new Error('Veuillez vous connecter.');
 const client = createClient<Database>(url, key, { global: { headers: { Authorization: auth } }, auth: { persistSession: false, autoRefreshToken: false } });
 const { data, error } = await client.auth.getUser(auth.slice(7)); if (error || !data.user) throw new Error('Votre session a expiré. Reconnectez-vous.');
 return { client, user: data.user };
}

function deepInfraHeaders() {
 const gatewayKey = process.env['LOVABLE_API_KEY']; const connectionKey = process.env['UDC_DEEPINFRA_API_KEY'];
 if (!gatewayKey || !connectionKey) throw new Error('DeepInfra n’est pas configuré. Connectez votre clé API pour activer l’IA.');
 return { Authorization: `Bearer ${gatewayKey}`, 'X-Connection-Api-Key': connectionKey, 'Content-Type': 'application/json' };
}

export function requireDeepInfra() {
 deepInfraHeaders();
}

function providerError(status: number, body: string) {
 let detail = body;
 try {
  const parsed = JSON.parse(body) as { error?: { message?: string } | string; message?: string };
  detail = typeof parsed.error === 'string' ? parsed.error : parsed.error?.message ?? parsed.message ?? body;
 } catch { /* Keep the provider's plain-text response. */ }
 if (status === 402) return new Error('DeepInfra (402) : le compte doit avoir un solde positif. Ajoutez des crédits ou activez la recharge automatique dans DeepInfra, puis réessayez.');
 return new Error(`DeepInfra (${status}) : ${detail.slice(0, 1200) || 'la demande a été refusée.'}`);
}

async function deepInfraPost(path: string, body: unknown) {
 const response = await fetch(`${DEEPINFRA_GATEWAY}${path}`, { method: 'POST', headers: deepInfraHeaders(), body: JSON.stringify(body) });
 if (!response.ok) {
  const errorBody = await response.text();
  console.error(`DeepInfra request failed [${response.status}]: ${errorBody}`);
  throw providerError(response.status, errorBody);
 }
 return response;
}

export async function llamaServer(body: unknown): Promise<Response> {
 return deepInfraPost('/v1/openai/chat/completions', body);
}

export async function embeddings(input: string[]): Promise<number[][]> {
 if (!input.length || input.some(text => !text.trim())) throw new Error('Aucun texte valide à indexer.');
 const response = await deepInfraPost('/v1/openai/embeddings', { model: EMBEDDING_MODEL, input, encoding_format: 'float' });
 const payload = await response.json() as { data?: { embedding?: number[]; index?: number }[]; error?: { message?: string } };
 if (payload.error?.message) throw new Error(`DeepInfra : ${payload.error.message}`);
 const vectors = [...(payload.data ?? [])].sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).map(item => item.embedding);
 if (vectors.length !== input.length || vectors.some(vector => !vector || vector.length !== EMBEDDING_DIMENSIONS || vector.some(value => !Number.isFinite(value)))) {
  throw new Error(`DeepInfra a renvoyé des vecteurs incompatibles (${EMBEDDING_DIMENSIONS} dimensions attendues).`);
 }
 return vectors as number[][];
}

export async function* readSSE(body: ReadableStream<Uint8Array>) {
 const reader = body.getReader(); const decoder = new TextDecoder(); let buffer = '';
 try {
  while (true) {
   const { done, value } = await reader.read(); if (done) break; buffer += decoder.decode(value, { stream: true }); let index;
   while ((index = buffer.indexOf('\n')) >= 0) {
    const line = buffer.slice(0, index).trim(); buffer = buffer.slice(index + 1);
    if (line.startsWith('data:')) {
     const data = line.slice(5).trim(); if (data === '[DONE]') return;
     if (data) yield JSON.parse(data) as { choices?: { delta?: { content?: string; annotations?: { url_citation?: { url: string; title: string } }[] }; finish_reason?: string }[]; error?: { message: string } };
    }
   }
  }
 } finally { reader.releaseLock(); }
}
