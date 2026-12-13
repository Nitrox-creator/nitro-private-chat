import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { splitDocument } from './config';
export const indexDocument=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.string().uuid()})).handler(async({data,context})=>{
 const {supabase}=context;const {data:doc,error}=await supabase.from('documents').select('*').eq('id',data.id).eq('user_id',context.userId).single();if(error||!doc)throw new Error('Document introuvable.');
 if(doc.status==='ready')return {success:true};
 const {requireLlamaServer}=await import('./provider.server');requireLlamaServer();
 try{const {embeddings}=await import('./provider.server');const chunks=splitDocument(doc.text_content);if(!chunks.length)throw new Error('Aucun texte extractible. Les PDF scannés nécessitent une reconnaissance de texte.');if(chunks.length>250)throw new Error('Ce document est trop long pour être indexé (300 000 caractères maximum).');
 const removed=await supabase.from('document_chunks').delete().eq('document_id',doc.id);if(removed.error)throw removed.error;
 for(let offset=0;offset<chunks.length;offset+=16){const batch=chunks.slice(offset,offset+16);const vectors=await embeddings(batch);const rows=batch.map((content,i)=>({document_id:doc.id,content,position:offset+i,embedding:JSON.stringify(vectors[i])}));const saved=await supabase.from('document_chunks').insert(rows);if(saved.error)throw saved.error;}
 const updated=await supabase.from('documents').update({status:'ready'}).eq('id',doc.id);if(updated.error)throw updated.error;return {success:true};
 }catch(e){await supabase.from('documents').update({status:'failed'}).eq('id',doc.id);throw new Error(e instanceof Error?e.message:'L’indexation a échoué.');}
});
export const deleteAccount=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({confirmation:z.literal('SUPPRIMER')})).handler(async({context})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data,error}=await context.supabase.storage.from('nitro-documents').list(context.userId,{limit:1000});if(error)throw error;if(data?.length){const removed=await context.supabase.storage.from('nitro-documents').remove(data.map(f=>`${context.userId}/${f.name}`));if(removed.error)throw removed.error;}
 const result=await supabaseAdmin.auth.admin.deleteUser(context.userId);if(result.error)throw result.error;return {success:true};
});
