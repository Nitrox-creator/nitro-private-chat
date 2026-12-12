import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
const SessionContext = createContext<{user: User | null; loading: boolean}>({user:null,loading:true});
export function SessionProvider({children}: {children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true); const router=useRouter(); const qc=useQueryClient();
 useEffect(()=>{ let alive=true; const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(!alive)return; setUser(session?.user??null); setLoading(false); if(['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event)){void router.invalidate(); if(event!=='SIGNED_OUT') void qc.invalidateQueries();}}); void supabase.auth.getUser().then(({data})=>{if(alive){setUser(data.user);setLoading(false);}}); return()=>{alive=false;subscription.unsubscribe();};},[router,qc]);
 return <SessionContext.Provider value={{user,loading}}>{children}</SessionContext.Provider>;
}
export const useSession=()=>useContext(SessionContext);
