import { createFileRoute } from '@tanstack/react-router';
import { Chat } from '@/components/nitro/chat';
import { pageHead } from '@/lib/nitro/config';
export const Route=createFileRoute('/_authenticated/chat/$threadId')({head:()=>pageHead('Discussion','Votre conversation privée avec NitroAI.'),component:Thread});
function Thread(){const {threadId}=Route.useParams();return <Chat key={threadId} threadId={threadId}/>;}
