import * as manuscript from './content.js?v=3a425c0';
import reflectionPaintings from './reflection-art.js?v=strength-1';
import principlePaintings from './principle-art.js';
import categories from './categories.js?v=strength-1';
import {parseManuscript} from './parse.js?v=quote-1';
const app=document.querySelector('#app');
let book=manuscript.default;
const github='https://github.com/DonalGeraghty/reflections-on-character-and-choice';
// An edition under review can be ahead of main. Fetch the same text as the bundle.
const raw=`https://raw.githubusercontent.com/DonalGeraghty/reflections-on-character-and-choice/${manuscript.revision || 'main'}/README.md`;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=x=>x.toLowerCase().replace(/[^\w\s-]/g,'').replace(/\s+/g,'-').trim();
const all=()=>book.chapters.flatMap(ch=>ch.reflections.map(r=>({...r,chapter:ch})));
const find=t=>all().find(r=>r.title===t)||all().find(r=>slug(r.title)===slug(t));
const route=r=>'#/read/'+encodeURIComponent(r.chapter.slug)+'/'+encodeURIComponent(r.slug);
const image=(id,cl='banner',alt='')=>'<img class="'+cl+'" src="./assets/'+id+'.webp" alt="'+esc(alt)+'">';
const back=(where='#/',label='Home')=>'<a class="back" href="'+where+'">‹ '+esc(label)+'</a>';
const page=(x,cls='')=>'<div class="page '+cls+'">'+x+'</div>';
const button=(href,label,cl='btn')=>'<a class="'+cl+'" href="'+href+'">'+esc(label)+'</a>';
function inline(text) {
  // Render only safe inline formatting; no raw HTML from the source.
  let html='',last=0;
  const re=/\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|\x60([^\x60]+)\x60/g;
  for(const m of String(text).matchAll(re)){
    html+=esc(text.slice(last,m.index));last=m.index+m[0].length;
    if(m[1]){let href=m[2];if(href.startsWith('#')){const target=all().find(r=>r.slug===href.slice(1));href=target?route(target):github+'/blob/main/README.md'+href;}
    else if(!/^https?:\/\//i.test(href)){href=github+'/blob/main/'+href;}
    html+='<a href="'+esc(href)+'">'+esc(m[1])+'</a>';}
    else if(m[3])html+='<strong>'+esc(m[3])+'</strong>';else if(m[4]) html+='<em>'+esc(m[4])+'</em>';else html+='<code>'+esc(m[5])+'</code>';
  }return html+esc(String(text).slice(last));
}
function quotation(paragraphs){return '<blockquote class="quote">'+paragraphs.map(p=>'<p>'+inline(p)+'</p>').join('')+'</blockquote>';}
function blocks(blocksList){return (blocksList||[]).map(b=>{
 if(b.type==='p')return '<p>'+inline(b.text)+'</p>';
 if(b.type==='quote')return quotation(b.paragraphs);
 if(b.type==='subtitle')return '<h3>'+inline(b.text)+'</h3>';
 if(b.type==='image'){let src=b.src.startsWith('images/')?'./'+b.src:b.src.startsWith('assets/')?'https://raw.githubusercontent.com/DonalGeraghty/reflections-on-character-and-choice/main/'+b.src:b.src;return '<figure><img src="'+esc(src)+'" alt="'+esc(b.alt)+'"><figcaption>'+inline(b.caption||'')+'</figcaption></figure>';}
 if(b.type==='table')return '<div class="table-wrap"><table><thead><tr>'+b.header.map(x=>'<th>'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(row=>'<tr>'+row.map(x=>'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 if(b.type==='callout')return '<p class="callout">'+inline(b.text)+'</p>';return '';
}).join('');}
function home(){return '<div class="book-home"><header class="book-title"><h1>Reflections</h1><p class="book-subtitle">On character and choice</p><p class="book-motto">Prepare with intention. Act with reason. Reflect with honesty.</p><a class="principles-entry" href="#/principles">Guiding principles</a></header><div class="chapter-gallery" aria-label="Chapters">'+book.chapters.map(chapterCard).join('')+'</div></div>';}
 // Retired situation URLs are kept only as links to the original manuscript.
const extras={
 'judgement/0':['Meet this moment with reason and good character'],
 'desire/1':['Make decisions in moments of clarity'],
 'desire/2':['Make eating well easier to sustain','Make decisions in moments of clarity'],
 'character/0':['Pause between the event and the judgement','Make decisions in moments of clarity'],
 'rest/0':['Make decisions in moments of clarity'],
 'effort/2':['Recognise what is up to us'],
 'purpose/1':['Let leisure be leisure']
};
function legacySituation(id,i,idx){const c=categories.find(x=>x.id===id),s=c?.situations[i];if(!s)return home();
 const pool=[...new Set([...s.titles,...(extras[id+'/'+i]||[])])].map(find).filter(Boolean);
 if(!pool.length)return home();
 const n=((Number(idx)||0)%pool.length+pool.length)%pool.length,r=pool[n];
 return reflection(r.chapter.slug,r.slug);
}
const practiceReflections={prepare:'Make decisions in moments of clarity',pause:'Pause between the event and the judgement',reflect:'Begin with intention, end with reflection'};
function legacyPractice(key){const r=find(practiceReflections[key]);return r?reflection(r.chapter.slug,r.slug):home();}
const chapterPaintings={
 'time-and-purpose':'purpose',
 'intention-and-habits':'act',
 'judgement-and-inner-freedom':'judgement',
 'change-and-learning':'reflect',
 'character-and-relationships':'character',
 'simplicity-and-restraint':'desire',
 'effort-and-resilience':'effort',
 'food-and-nourishment':'prepare',
 'rest-and-recovery':'rest'
};
const chapterRoute=ch=>'#/read/'+encodeURIComponent(ch.slug);
const chapterArt=ch=>chapterPaintings[ch.slug]||'pause';
function chapterCard(ch){return '<a class="chapter-cover" href="'+chapterRoute(ch)+'">'+image(chapterArt(ch),'chapter-cover-art','')+'<div class="chapter-cover-copy"><h2>'+esc(ch.title)+'</h2><p>'+esc(ch.phrase)+'</p></div></a>';}
// The old manuscript landing URL remains a direct alias of the atlas.
function library(){return home();}
function reflectionArt(r,ch,cl='reflection-card-art',lazy=true){const src=reflectionPaintings[ch.slug+'/'+r.slug]||'assets/'+chapterArt(ch)+'.webp';return '<img class="'+cl+'" src="./'+esc(src)+'" alt="" decoding="async"'+(lazy?' loading="lazy"':'')+'>';}
function reflectionCard(r,ch){return '<a class="reflection-cover" href="'+route({...r,chapter:ch})+'">'+reflectionArt(r,ch)+'<div class="reflection-cover-copy"><h3>'+esc(r.title)+'</h3></div></a>';}
function chapterPage(chSlug){const ch=book.chapters.find(c=>c.slug===chSlug);if(!ch)return library();const i=book.chapters.indexOf(ch),prev=book.chapters[i-1],next=book.chapters[i+1];return page(back('#/','Contents')+'<header class="chapter-hero">'+image(chapterArt(ch),'chapter-hero-art','')+'<div class="chapter-hero-copy"><h1>'+esc(ch.title)+'</h1><p>'+esc(ch.phrase)+'</p></div></header><div class="reflection-gallery">'+ch.reflections.map(r=>reflectionCard(r,ch)).join('')+'</div><nav class="chapter-neighbours" aria-label="Chapter navigation">'+(prev?'<a href="'+chapterRoute(prev)+'"><small>Previous chapter</small><span>'+esc(prev.title)+'</span></a>':'<span></span>')+(next?'<a href="'+chapterRoute(next)+'"><small>Next chapter</small><span>'+esc(next.title)+'</span></a>':'')+'</nav>','chapter-page');}
function principleCard(t){const art=principlePaintings[t.title];const links=(t.links||[]).map(l=>{const r=all().find(x=>x.slug===l.target);return r?'<li><a href="'+route(r)+'">'+esc(l.label)+'</a></li>':'';}).filter(Boolean).join('');return '<section class="principle-card'+(art?'':' principle-card-no-art')+'">'+(art?'<div class="principle-image"><img src="./'+esc(art)+'" alt="" decoding="async" loading="lazy"></div>':'')+'<div class="principle-copy"><h2>'+esc(t.title)+'</h2><p>'+inline(t.text)+'</p>'+(links?'<ul class="principle-links">'+links+'</ul>':'')+'</div></section>';}
// Preserve the manuscript's ordered path, presenting its nine statements as three painted movements.
const pathMovements=[{title:'Direction',art:'purpose'},{title:'Character',art:'pause'},{title:'Balance',art:'rest'}];
function principleOutro(paragraphs){
 const clean=s=>String(s).trim().replace(/^\*\*(.*?)\*\*$/,'$1').trim();
 const heading=paragraphs.findIndex(p=>clean(p)==='The path through the book');
 const steps=heading>=0&&heading+1<paragraphs.length?clean(paragraphs[heading+1]).split('→').map(s=>s.trim()):[];
 // If the manuscript's structure changes, keep rendering its original prose rather than losing content.
 if(steps.length!==9||steps.some(s=>!s))return paragraphs.map(x=>'<p>'+inline(x)+'</p>').join('');
 const cards=pathMovements.map((m,i)=>'<div class="path-painting">'+image(m.art,'path-painting-art','')+'<div class="path-painting-copy"><h3>'+esc(m.title)+'</h3><ul role="list">'+steps.slice(i*3,i*3+3).map(s=>'<li>'+inline(s)+'</li>').join('')+'</ul></div></div>').join('');
 const prose=items=>items.map(x=>'<p>'+inline(x)+'</p>').join('');
 return prose(paragraphs.slice(0,heading))+'<section class="book-path" aria-labelledby="book-path-title"><h2 id="book-path-title">'+esc(clean(paragraphs[heading]))+'</h2><div class="path-triptych">'+cards+'</div></section>'+prose(paragraphs.slice(heading+2));
}
function principles(){return page(back('#/','Contents')+'<div class="principles-intro"><h1 class="page-title">Guiding principles</h1><blockquote class="quote">'+inline(book.principles.phrase)+'</blockquote><div class="prose">'+book.principles.intro.map(x=>'<p>'+inline(x)+'</p>').join('')+'</div></div><div class="principle-collection">'+book.principles.themes.map(principleCard).join('')+'</div><div class="principles-outro prose">'+principleOutro(book.principles.outro)+'</div>','principles-page');}
// A reflection has one illustrated reading layout.
function reflection(ch,sl){
 if(ch==='effort-and-resilience'&&sl==='5-give-aerobic-fitness-a-central-place')sl='5-care-for-the-body-that-carries-you';
 if(ch==='effort-and-resilience'&&sl==='4-build-through-progressive-overload')sl='4-build-strength-patiently';
 const r=all().find(x=>x.chapter.slug===ch&&x.slug===sl);if(!r)return library();
 const ix=r.chapter.reflections.findIndex(x=>x.slug===sl);const prev=r.chapter.reflections[ix-1],next=r.chapter.reflections[ix+1];
 return page(back(chapterRoute(r.chapter),r.chapter.title)+'<article class="reading"><header class="reflection-heading">'+reflectionArt(r,r.chapter,'reflection-reading-art',false)+'<div><div class="eyebrow">'+esc(r.chapter.title)+'</div><h1 class="page-title">'+esc(r.title)+'</h1></div></header>'+quotation(r.phrase.split('\n\n'))+'<div class="prose">'+blocks(r.blocks)+'</div><nav class="reading-nav" aria-label="Reflection navigation">'+(prev?button(route({...prev,chapter:r.chapter}),'Previous','text-btn'):'<span></span>')+(next?button(route({...next,chapter:r.chapter}),'Next','text-btn'):'<span></span>')+'</nav></article>');}
function render(scroll=true){
 const p=location.hash.replace(/^#\/?/,'').split('/').map(x=>{try{return decodeURIComponent(x)}catch{return x}});
 let html;
 switch(p[0]){case 'pause':case 'prepare':case 'reflect':html=legacyPractice(p[0]);break;case 'situation':html=p.length>2?legacySituation(p[1],Number(p[2]),p[3]):home();break;case 'read':html=p[2]?reflection(p[1],p[2]):p[1]?chapterPage(p[1]):library();break;case 'principles':html=principles();break;default:html=home();}
 document.body.classList.toggle('on-contents',html.startsWith('<div class="book-home">'));
 app.innerHTML=html;if(scroll){window.scrollTo(0,0);app.focus({preventScroll:true});}
}
window.addEventListener('hashchange',()=>render());
render(false);
(async()=>{try{const res=await fetch(raw,{cache:'no-cache',signal:AbortSignal.timeout(6000)});if(!res.ok)throw Error('GitHub unavailable');const fresh=parseManuscript(await res.text());if(!fresh.chapters.length||!fresh.chapters.every(c=>c.reflections.length))throw Error('Invalid manuscript');book=fresh;render(false);}catch{/* The validated bundled manuscript remains available. */}})();
