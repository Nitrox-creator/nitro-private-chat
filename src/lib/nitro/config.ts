import { z } from 'zod';
export const MODELS = [
  { id: 'meta-llama/llama-3.3-70b-instruct', name: 'Llama 3.3', provider: 'Meta', description: 'Polyvalent, créatif et naturel', badge: 'Polyvalent' },
  { id: 'deepseek/deepseek-chat-v3.1', name: 'DeepSeek V3.1', provider: 'DeepSeek', description: 'Raisonnement, code et analyse', badge: 'Raisonnement' },
  { id: 'qwen/qwen3-235b-a22b-2507', name: 'Qwen3', provider: 'Qwen', description: 'Précision et langues du monde', badge: 'Multilingue' },
  { id: 'mistralai/mistral-small-3.2-24b-instruct', name: 'Mistral Small 3.2', provider: 'Mistral AI', description: 'Rapide, efficace et européen', badge: 'Rapide' },
] as const;
export const DEFAULT_MODEL = MODELS[0].id;
export const EMBEDDING_MODEL = 'qwen/qwen3-embedding-8b';
export const chatInputSchema = z.object({ conversationId: z.string().uuid(), content: z.string().trim().min(1).max(16000), model: z.enum(MODELS.map(m => m.id)), temperature: z.number().min(0).max(2), webSearch: z.boolean(), useDocuments: z.boolean(), useMemory: z.boolean() });
export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} · NitroAI` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} · NitroAI` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
export function splitDocument(text: string) {
 const cleaned = text.replace(/\u0000/g, '').trim(); const chunks: string[] = [];
 for (let i=0; i<cleaned.length; i+=1200) { const chunk=cleaned.slice(i,i+1500).trim(); if(chunk) chunks.push(chunk); }
 return chunks;
}
export function validateFile(file: { name: string; size: number }) {
 if(!/\.(pdf|txt|docx|md)$/i.test(file.name)) throw new Error('Formats acceptés : PDF, TXT, DOCX et MD.');
 if(file.size>20*1024*1024) throw new Error('Le fichier dépasse 20 Mo.');
 if(file.size===0) throw new Error('Ce fichier est vide.');
}
