import { createFileRoute } from '@tanstack/react-router';
import { HistoryPage } from '@/components/nitro/pages';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/_authenticated/history')({head:()=>pageHead('Historique','Retrouvez et gérez vos conversations privées avec NitroAI.'),component:()=> <HistoryPage/>});
