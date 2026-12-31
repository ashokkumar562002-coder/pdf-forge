export const groups = [
  {label:'Organize', ids:['merge-pdf','split-pdf','organize-pdf','extract-pages','delete-pages','rotate-pdf']},
  {label:'Convert', ids:['jpg-to-pdf','pdf-to-jpg','compress-pdf']},
  {label:'Edit', ids:['watermark-pdf','page-numbers']}
];
export const tools = {
 'merge-pdf':{name:'Merge PDF', description:'Combine several PDFs into one document, in the order you choose.', action:'Merge files', multiple:true, accepts:'pdf', icon:'merge'},
 'split-pdf':{name:'Split PDF', description:'Separate a PDF into individual pages or a custom range of pages.', action:'Split PDF', accepts:'pdf', icon:'split'},
 'organize-pdf':{name:'Reorder pages', description:'Arrange pages visually and save the new document order.', action:'Save page order', accepts:'pdf', icon:'reorder'},
 'extract-pages':{name:'Extract pages', description:'Keep the pages you need in a separate PDF.', action:'Extract pages', accepts:'pdf', icon:'extract'},
 'delete-pages':{name:'Delete pages', description:'Remove selected pages without changing the original file.', action:'Delete selected pages', accepts:'pdf', icon:'delete'},
 'rotate-pdf':{name:'Rotate PDF', description:'Correct the orientation of all or selected pages.', action:'Rotate pages', accepts:'pdf', icon:'rotate'},
 'jpg-to-pdf':{name:'Images to PDF', description:'Combine JPG and PNG images into a single PDF document.', action:'Create PDF', accepts:'image', multiple:true, icon:'image'},
 'pdf-to-jpg':{name:'PDF to JPG', description:'Export each PDF page as a high-quality JPG image.', action:'Convert to JPG', accepts:'pdf', icon:'photo'},
 'compress-pdf':{name:'Compress PDF', description:'Reduce file size by rendering pages at a chosen resolution.', action:'Compress PDF', accepts:'pdf', icon:'compress'},
 'watermark-pdf':{name:'Watermark PDF', description:'Apply a text watermark to every page of a PDF.', action:'Add watermark', accepts:'pdf', icon:'watermark'},
 'page-numbers':{name:'Page numbers', description:'Add consistent page numbering to your document.', action:'Add page numbers', accepts:'pdf', icon:'numbers'}
};
export const icons = {
 merge:'<rect x="3" y="3" width="10" height="13" rx="1.5"/><rect x="11" y="8" width="10" height="13" rx="1.5"/><path d="M6 9h4m4 5h4"/>',
 split:'<rect x="3" y="3" width="8" height="18" rx="1.5"/><rect x="15" y="3" width="6" height="18" rx="1.5"/><path d="M13 6v3m0 3v3m0 3v1"/>',
 reorder:'<rect x="4" y="3" width="12" height="7" rx="1"/><rect x="4" y="14" width="12" height="7" rx="1"/><path d="m19 7 2-2 2 2m-2-2v14m-2-2 2 2 2-2"/>',
 extract:'<path d="M12 3H4v18h13v-7M12 3v6h6M12 3l6 6M12 15h9m-3-3 3 3-3 3"/>',
 delete:'<path d="M6 7h12M9 7V4h6v3M8 7l1 14h6l1-14M11 11v6m2-6v6"/>',
 rotate:'<path d="M4 12a8 8 0 1 1 7 8M4 12V5m0 7h7"/><path d="M10 10h6v6h-6z"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="9" cy="9" r="1.5"/><path d="m3 16 6-5 4 4 3-3 5 5"/>',
 photo:'<path d="M5 3h9l5 5v13H5zM14 3v5h5"/><circle cx="10" cy="11" r="1"/><path d="m7 17 3-3 3 2 2-2 3 3"/>',
 compress:'<path d="M3 9h6V3M21 9h-6V3M3 15h6v6m12-6h-6v6M9 9l-5-5m11 5 5-5M9 15l-5 5m11-5 5 5"/>',
 watermark:'<path d="M12 3 5 15a7 7 0 0 0 14 0L12 3Z"/><path d="M8 16a4 4 0 0 0 4 3"/>',
 numbers:'<path d="M5 3h14v18H5zM8 7h8M8 10h8M8 17h2l-1-1v-2m5 3h2"/>',
 upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
 file:'<path d="M5 3h9l5 5v13H5zM14 3v5h5M8 13h8m-8 4h6"/>',
 shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9S4 17 4 12V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>', up:'<path d="m6 14 6-6 6 6"/>', down:'<path d="m6 10 6 6 6-6"/>'
};
export const icon = (name, cls='') => `<svg class="${cls}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.file}</svg>`;
