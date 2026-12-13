import { validateFile } from './config';
export async function extractText(file:File){validateFile(file);let text='';
 const ext=file.name.split('.').pop()?.toLowerCase();
 if(ext==='pdf'){const pdfjs=await import('pdfjs-dist');const worker=await import('pdfjs-dist/build/pdf.worker.min.mjs?url');pdfjs.GlobalWorkerOptions.workerSrc=worker.default;const task=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())});const doc=await task.promise;try{for(let i=1;i<=doc.numPages;i++){const page=await doc.getPage(i);const content=await page.getTextContent();text+=content.items.map(item=>'str' in item?item.str:'').join(' ')+'\n';if(text.length>300000)throw new Error('Ce document est trop long (300 000 caractères maximum).');}}finally{await task.destroy();}}
 else if(ext==='docx'){const mammoth=await import('mammoth/mammoth.browser');text=(await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()})).value;}
 else text=await file.text();
 text=text.replace(/\u0000/g,'').trim();if(!text)throw new Error('Aucun texte détecté. Les documents scannés ne sont pas pris en charge.');if(text.length>300000)throw new Error('Ce document est trop long (300 000 caractères maximum).');return text;
}
