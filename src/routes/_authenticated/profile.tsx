import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/components/nitro/pages';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/_authenticated/profile')({head:()=>pageHead('Profil','Gérez votre profil personnel et votre compte NitroAI.'),component:()=> <SettingsPage isProfile/>});
