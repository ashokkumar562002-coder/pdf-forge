import {allPages,basename,fit,smallerResult} from './core.mjs';
const vendorRoot=new URL('../vendor/',import.meta.url);
let docLib,renderLib;
const loadingTasks=new WeakMap();
export async function pdfLib(){
 if(!docLib){docLib=(async()=>{if(!globalThis.PDFLib){await loadScript(new URL('pdf-lib.min.js',vendorRoot).href);}return globalThis.PDFLib;})();}return docLib;
}
async function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('Could not load document processing library. Check your connection and reload.'));document.head.append(s);});}
// Store-mode ZIP: PDFs and JPEGs are typically compressed already. UTF-8 filenames.
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
const crc32=bytes=>{let c=0xffffffff;for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
export async function zipFiles(files){
 const parts=[],central=[];let offset=0,centralSize=0;const encoder=new TextEncoder();
 for(const f of files){const name=encoder.encode(f.name),bytes=f.bytes,crc=crc32(bytes);if(bytes.length>0xffffffff||offset>0xffffffff||name.length>65535)throw new Error('ZIP file is too large. Download files individually.');const local=new Uint8Array(30+name.length),l=new DataView(local.buffer);l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x0800,true);l.setUint32(14,crc,true);l.setUint32(18,bytes.length,true);l.setUint32(22,bytes.length,true);l.setUint16(26,name.length,true);local.set(name,30);parts.push(local,bytes);
 const entry=new Uint8Array(46+name.length),e=new DataView(entry.buffer);e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint32(16,crc,true);e.setUint32(20,bytes.length,true);e.setUint32(24,bytes.length,true);e.setUint16(28,name.length,true);e.setUint32(42,offset,true);entry.set(name,46);central.push(entry);offset+=local.length+bytes.length;centralSize+=entry.length;}
 if(files.length>65535||offset+centralSize>0xffffffff)throw new Error('ZIP file is too large. Download files individually.');const end=new Uint8Array(22),d=new DataView(end.buffer);d.setUint32(0,0x06054b50,true);d.setUint16(8,files.length,true);d.setUint16(10,files.length,true);d.setUint32(12,centralSize,true);d.setUint32(16,offset,true);return new Uint8Array(await new Blob([...parts,...central,end]).arrayBuffer());
}
export async function renderer(){if(!renderLib){renderLib=import(new URL('pdf.min.mjs',vendorRoot).href).then(lib=>{lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',vendorRoot).href;return lib;});}return renderLib;}
export async function readPdf(bytes){const {PDFDocument}=await pdfLib();return PDFDocument.load(bytes,{ignoreEncryption:false,updateMetadata:false});}
export async function openRenderer(bytes){const lib=await renderer();const task=lib.getDocument({data:new Uint8Array(bytes),cMapUrl:new URL('cmaps/',vendorRoot).href,cMapPacked:true,standardFontDataUrl:new URL('standard_fonts/',vendorRoot).href,wasmUrl:new URL('wasm/',vendorRoot).href,isEvalSupported:false,enableXfa:false});try{const doc=await task.promise;loadingTasks.set(doc,task);return doc;}catch(e){await task.destroy();throw e;}}
export async function closeRenderer(doc){const task=loadingTasks.get(doc);if(task){loadingTasks.delete(doc);await task.destroy();}}
export async function renderPage(doc,index,scale=1.5,maxEdge=2600){const page=await doc.getPage(index+1);let vp=page.getViewport({scale});if(Math.max(vp.width,vp.height)>maxEdge)vp=page.getViewport({scale:scale*maxEdge/Math.max(vp.width,vp.height)});const canvas=document.createElement('canvas');canvas.width=Math.ceil(vp.width);canvas.height=Math.ceil(vp.height);const context=canvas.getContext('2d',{alpha:false});await page.render({canvasContext:context,viewport:vp,canvas,background:'#ffffff'}).promise;return {canvas,width:vp.width,height:vp.height};}
export const canvasBytes=(canvas,mime='image/jpeg',quality=.85)=>new Promise((resolve,reject)=>canvas.toBlob(async blob=>blob?resolve(new Uint8Array(await blob.arrayBuffer())):reject(new Error('Could not encode page image.')),mime,quality));
const output=(name,bytes,type='application/pdf')=>({name,bytes,type});
async function copiedPdf(source,indices){const {PDFDocument}=await pdfLib();const out=await PDFDocument.create();for(const page of await out.copyPages(source,indices))out.addPage(page);return new Uint8Array(await out.save({useObjectStreams:true}));}
const pdfName=(name,suffix)=>`${basename(name)}-${suffix}.pdf`;
export async function runTool(id,files,opts,report=()=>{}){
 const {PDFDocument,StandardFonts,degrees,rgb}=await pdfLib(); const first=files[0], name=first.name;let outputs=[],note='';
 if(id==='merge-pdf'){
  const out=await PDFDocument.create();for(let i=0;i<files.length;i++){report(i/files.length,`Merging document ${i+1} of ${files.length}`);const d=await readPdf(files[i].bytes);for(const p of await out.copyPages(d,d.getPageIndices()))out.addPage(p);} outputs=[output('merged.pdf',new Uint8Array(await out.save({useObjectStreams:true})))];
 }else if(id==='jpg-to-pdf'){
  const out=await PDFDocument.create();for(let i=0;i<files.length;i++){report(i/files.length,`Adding image ${i+1} of ${files.length}`);const f=files[i],isPNG=f.bytes[0]===137&&f.bytes[1]===80;const im=await (isPNG?out.embedPng(f.bytes):out.embedJpg(f.bytes));let W=595.28,H=841.89;if(opts.paper==='letter'){W=612;H=792;}if(opts.paper==='original'){const shrink=Math.min(1,14400/Math.max(im.width,im.height));W=im.width*shrink;H=im.height*shrink;}else if(opts.orientation==='landscape'||(opts.orientation==='auto'&&im.width>im.height)){[W,H]=[H,W];}const p=out.addPage([W,H]);const margin=opts.paper==='original'?0:20;const pos=fit(im.width,im.height,W-margin*2,H-margin*2);p.drawImage(im,{x:pos.x+margin,y:pos.y+margin,width:pos.width,height:pos.height});}outputs=[output('images.pdf',new Uint8Array(await out.save({useObjectStreams:true})))];
 }else if(id==='compress-pdf'||id==='pdf-to-jpg'){
  const doc=await openRenderer(first.bytes);try{if(id==='compress-pdf'){
   if(opts.quality==='lossless'){const d=await readPdf(first.bytes);const res=smallerResult(first.bytes,new Uint8Array(await d.save({useObjectStreams:true,addDefaultPage:false})));outputs=[output(pdfName(name,'compressed'),res.bytes)];note=res.usedOriginal?'No smaller lossless version was found. The original has been retained.':'Lossless structural optimization. Text and vectors are retained.';}
   else{const out=await PDFDocument.create();const settings={low:[0.85,.56],balanced:[1.25,.72],high:[1.7,.84]}[opts.quality]||[1.25,.72];for(let i=0;i<doc.numPages;i++){report(i/doc.numPages,`Compressing page ${i+1} of ${doc.numPages}`);const original=await doc.getPage(i+1),vp=original.getViewport({scale:1});const {canvas}=await renderPage(doc,i,settings[0]);const im=await out.embedJpg(await canvasBytes(canvas,'image/jpeg',settings[1]));out.addPage([vp.width,vp.height]).drawImage(im,{x:0,y:0,width:vp.width,height:vp.height});canvas.width=canvas.height=0;}const res=smallerResult(first.bytes,new Uint8Array(await out.save({useObjectStreams:true})));outputs=[output(pdfName(name,'compressed'),res.bytes)];note=res.usedOriginal?'This PDF was already smaller than the recompressed version, so the original is retained.':'Compressed output uses page images. Text selection, forms and links are not preserved.';}
   const actual=outputs[0].bytes.byteLength;const saved=Math.round((1-actual/first.bytes.byteLength)*100);note+=` ${Math.max(0,saved)}% reduction.`;
  }else{const quality=Number(opts.quality)/100;for(let i=0;i<doc.numPages;i++){report(i/doc.numPages,`Rendering page ${i+1} of ${doc.numPages}`);const {canvas}=await renderPage(doc,i,Number(opts.scale));outputs.push(output(`${basename(name)}-page-${i+1}.jpg`,await canvasBytes(canvas,'image/jpeg',quality),'image/jpeg'));canvas.width=canvas.height=0;}}
  }finally{await closeRenderer(doc);}
 }else{
  const doc=await readPdf(first.bytes),count=doc.getPageCount(); const indices=opts.indices||allPages(count);
  if(id==='split-pdf'){
   if(opts.mode==='individual'){for(let i=0;i<count;i++){report(i/count,`Separating page ${i+1} of ${count}`);outputs.push(output(`${basename(name)}-page-${i+1}.pdf`,await copiedPdf(doc,[i])));}}
   else outputs=[output(pdfName(name,'range'),await copiedPdf(doc,indices))];
  }else if(id==='organize-pdf'){outputs=[output(pdfName(name,'reordered'),await copiedPdf(doc,opts.order))];}
  else if(id==='extract-pages'){outputs=[output(pdfName(name,'extracted'),await copiedPdf(doc,indices))];}
  else if(id==='delete-pages'){const keep=allPages(count).filter(i=>!indices.includes(i));if(!keep.length)throw new Error('Keep at least one page in the PDF.');outputs=[output(pdfName(name,'edited'),await copiedPdf(doc,keep))];}
  else if(id==='rotate-pdf'){for(const i of indices){const p=doc.getPages()[i];p.setRotation(degrees((p.getRotation().angle+Number(opts.angle)+360)%360));}outputs=[output(pdfName(name,'rotated'),new Uint8Array(await doc.save({useObjectStreams:true})))];}
  else if(id==='watermark-pdf'){
   if(!opts.text.trim())throw new Error('Enter watermark text.');const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');ctx.font='bold 100px Arial, sans-serif';const w=Math.ceil(ctx.measureText(opts.text).width+30);canvas.width=w;canvas.height=140;ctx.font='bold 100px Arial, sans-serif';ctx.textBaseline='middle';ctx.fillStyle='#222222';ctx.fillText(opts.text,15,70);const PNG=await doc.embedPng(await canvasBytes(canvas,'image/png'));
   for(const p of doc.getPages()){const {width,height}=p.getSize(),target=Math.min(width*.75,Math.min(width,height)*.93),H=target*PNG.height/PNG.width;const angle=Number(opts.angle)*Math.PI/180;const x=width/2-(target*Math.cos(angle)-H*Math.sin(angle))/2,y=height/2-(target*Math.sin(angle)+H*Math.cos(angle))/2;p.drawImage(PNG,{width:target,height:H,x,y,rotate:degrees(Number(opts.angle)),opacity:Number(opts.opacity)/100});}outputs=[output(pdfName(name,'watermarked'),new Uint8Array(await doc.save({useObjectStreams:true})))];
  }else if(id==='page-numbers'){
   const font=await doc.embedFont(StandardFonts.Helvetica);const size=Number(opts.size),start=Number(opts.start);for(let i=0;i<count;i++){const p=doc.getPages()[i],{width,height}=p.getSize(),text=String(start+i),w=font.widthOfTextAtSize(text,size),x=opts.position.endsWith('left')?22:opts.position.endsWith('right')?width-w-22:(width-w)/2,y=opts.position.startsWith('top')?height-24-size:22;p.drawText(text,{x,y,size,font,color:rgb(.18,.18,.18)});}outputs=[output(pdfName(name,'numbered'),new Uint8Array(await doc.save({useObjectStreams:true})))];
  }
 }
 report(1,'Done');return {outputs,note};
}
