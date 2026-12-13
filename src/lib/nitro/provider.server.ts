import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { LLAMA_SETUP_MESSAGE } from './config';
export async function authenticatedClient(request:Request) {
 const url=process.env['SUPABASE_URL'];const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const auth=request.headers.get('Authorization');
 if(!url||!key) throw new Error('Le service de comptes est indisponible.');
 if(!auth?.startsWith('Bearer ')) throw new Error('Veuillez vous connecter.');
 const client=createClient<Database>(url,key,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await client.auth.getUser(auth.slice(7));if(error||!data.user) throw new Error('Votre session a expiré. Reconnectez-vous.');
 return {client,user:data.user};
}
// No provider fallback: a dedicated Llama server must be connected first.
export function requireLlamaServer(): never {
 throw new Error(LLAMA_SETUP_MESSAGE);
}
export async function llamaServer(_body:unknown):Promise<Response> {
 return requireLlamaServer();
}
export async function embeddings(_input:string[]):Promise<number[][]> {
 return requireLlamaServer();
}
export async function* readSSE(body:ReadableStream<Uint8Array>){
 const reader=body.getReader();const decoder=new TextDecoder();let buffer='';
 try {while(true){const {done,value}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});let index;while((index=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,index).trim();buffer=buffer.slice(index+1);if(line.startsWith('data:')){const data=line.slice(5).trim();if(data==='[DONE]')return;if(data)yield JSON.parse(data) as {choices?:{delta?:{content?:string;annotations?:{url_citation?:{url:string;title:string}}[]};finish_reason?:string}[];error?:{message:string}};}}}} finally {reader.releaseLock();}
}
