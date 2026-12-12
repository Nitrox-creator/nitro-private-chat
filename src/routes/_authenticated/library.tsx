import { createFileRoute } from '@tanstack/react-router';
import { LibraryPage } from '@/components/nitro/pages';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/_authenticated/library')({head:()=>pageHead('Bibliothèque','Importez et interrogez vos documents personnels avec NitroAI.'),component:()=> <LibraryPage/>});
