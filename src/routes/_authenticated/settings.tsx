import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/components/nitro/pages';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/_authenticated/settings')({head:()=>pageHead('Paramètres','Personnalisez votre modèle, votre mémoire et votre expérience NitroAI.'),component:()=> <SettingsPage/>});
