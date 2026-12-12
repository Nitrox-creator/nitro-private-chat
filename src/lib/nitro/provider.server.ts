import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { EMBEDDING_MODEL } from './config';
export async function authenticatedClient(request:Request) {
 const url=process.env['SUPABASE_URL'];const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const auth=request.headers.get('Authorization');
 if(!url||!key) throw new Error('Le service de comptes est indisponible.');
 if(!auth?.startsWith('Bearer ')) throw new Error('Veuillez vous connecter.');
 const client=createClient<Database>(url,key,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await client.auth.getUser(auth.slice(7));if(error||!data.user) throw new Error('Votre session a expiré. Reconnectez-vous.');
 return {client,user:data.user};
}
export async function openRouter(path:string,body?:unknown) {
 const key=process.env['UDC_OPENROUTER_API_KEY'];const lovable=process.env['LOVABLE_API_KEY'];
 if(!key||!lovable)throw new Error('La connexion OpenRouter doit être configurée.');
 const res=await fetch(`https://connector-gateway.lovable.dev/udc_openrouter/${path}`,{method:body?'POST':'GET',headers:{Authorization:`Bearer ${lovable}`,'X-Connection-Api-Key':key,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 if(!res.ok){const detail=await res.text();console.error('OpenRouter',res.status,detail);throw new Error(res.status===429?'Quota OpenRouter atteint. Réessayez plus tard.':res.status===402?'Le crédit OpenRouter est insuffisant. Rechargez le compte OpenRouter.':`OpenRouter a refusé la demande (${res.status}). Vérifiez la connexion ou le modèle.`);}
 return res;
}
export async function embeddings(input:string[]) {
 const res=await openRouter('embeddings',{model:EMBEDDING_MODEL,input});const payload=await res.json() as {data?:{embedding:number[];index:number}[];error?:{message:string}};
 if(payload.error)throw new Error(payload.error.message);const result=payload.data?.sort((a,b)=>a.index-b.index).map(v=>v.embedding);
 if(!result||result.length!==input.length||result.some(v=>v.length!==4096||v.some(n=>!Number.isFinite(n))))throw new Error('Réponse d’indexation invalide.');return result;
}
export async function* readSSE(body:ReadableStream<Uint8Array>){
 const reader=body.getReader();const decoder=new TextDecoder();let buffer='';
 try {while(true){const {done,value}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});let index;while((index=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,index).trim();buffer=buffer.slice(index+1);if(line.startsWith('data:')){const data=line.slice(5).trim();if(data==='[DONE]')return;if(data)yield JSON.parse(data) as {choices?:{delta?:{content?:string;annotations?:{url_citation?:{url:string;title:string}}[]};finish_reason?:string}[];error?:{message:string}};}}}} finally {reader.releaseLock();}
}
