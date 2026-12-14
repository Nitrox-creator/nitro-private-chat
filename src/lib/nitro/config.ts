import { z } from 'zod';
export const MODELS = [
  { id: 'meta-llama/Llama-3.3-70B-Instruct-Turbo', name: 'Llama 3.3', provider: 'Meta · DeepInfra', description: 'Polyvalent, créatif et naturel', badge: 'Polyvalent' },
] as const;
export const DEFAULT_MODEL = MODELS[0].id;
export const DEEPINFRA_NOTICE = 'Llama 3.3 est fourni par DeepInfra. Les contenus que vous activez sont transmis à DeepInfra pour générer les réponses.';
export const WEB_SEARCH_MESSAGE = 'La recherche web n’est pas encore disponible avec DeepInfra.';
export const EMBEDDING_MODEL = 'Qwen/Qwen3-Embedding-8B';
export const EMBEDDING_DIMENSIONS = 4096;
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
