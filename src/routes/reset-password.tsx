import { createFileRoute } from '@tanstack/react-router';
import { ResetPage } from '@/components/nitro/auth';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/reset-password')({head:()=>pageHead('Nouveau mot de passe','Choisissez un nouveau mot de passe pour votre compte NitroAI.'),component:ResetPage});
