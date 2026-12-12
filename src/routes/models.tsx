import { createFileRoute } from '@tanstack/react-router';
import { ModelsPage } from '@/components/nitro/pages';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/models')({head:()=>pageHead('Modèles IA','Choisissez les modèles open source qui donnent vie à vos projets.'),component:ModelsPage});
