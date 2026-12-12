import { createFileRoute } from '@tanstack/react-router';
import { MemoryPage } from '@/components/nitro/pages';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/_authenticated/memory')({head:()=>pageHead('Mémoire','Gérez les souvenirs personnels que vous partagez avec NitroAI.'),component:()=> <MemoryPage/>});
