/* Fit short mobile labels only when a tiny orphan line would otherwise remain. */
(()=>{
 const originals=new WeakMap();let pending;
 const selector='main h1,main h2,main h3,main h4,main p,main button,main .button,main summary,main label,main .lower-link';
 function lineLengths(el){const lines=new Map(),walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){for(let i=0;i<node.length;i++){if(!node.textContent[i].trim())continue;const r=document.createRange();r.setStart(node,i);r.setEnd(node,i+1);const rect=r.getBoundingClientRect();if(!rect.width)continue;const y=Math.round(rect.top/3)*3;lines.set(y,(lines.get(y)||0)+1)}}return [...lines.values()]}
 function fit(){document.querySelectorAll(selector).forEach(el=>{if(!originals.has(el))originals.set(el,el.style.fontSize);el.style.fontSize=originals.get(el);if(innerWidth>640||!el.getClientRects().length||el.textContent.trim().length>95||el.querySelector('input,select,textarea,img'))return;const size=parseFloat(getComputedStyle(el).fontSize),floor=Math.min(size,el.matches('h1,h2,h3,h4')?16:12);let lines=lineLengths(el);if(lines.length<2||lines.at(-1)>3)return;for(let next=size-.5;next>=Math.max(floor,size*.86);next-=.5){el.style.fontSize=next+'px';lines=lineLengths(el);if(lines.length===1||lines.at(-1)>3)break}})}
 function schedule(){clearTimeout(pending);pending=setTimeout(fit,80)}
 addEventListener('resize',schedule);new MutationObserver(schedule).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});if(document.fonts)document.fonts.ready.then(schedule);schedule();
})();
