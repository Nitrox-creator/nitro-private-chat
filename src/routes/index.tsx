import { createFileRoute } from '@tanstack/react-router';
import { Chat } from '@/components/nitro/chat';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/')({head:()=>pageHead('Votre assistant IA','Discutez avec NitroAI, votre assistant open source, dans un espace personnel et privé.'),component:()=> <Chat/>});
