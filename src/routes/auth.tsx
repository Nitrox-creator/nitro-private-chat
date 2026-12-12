import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/components/nitro/auth';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/auth')({head:()=>pageHead('Connexion','Connectez-vous ou créez votre espace personnel NitroAI.'),component:AuthPage});
