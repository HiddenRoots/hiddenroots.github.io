(()=>{const groups=[{name:"Métis Resources",path:"metis-resources.html",id:"hr-resource-menu",links:[["metis-resources.html","Explore All Resources"],["census-records.html","Census Records"],["red-river-ancestry.html","Red River Ancestry Records"],["mothers-of-resistance.html","Mothers of Resistance"],["metis-scrip.html","Métis Scrip Records"],["hbc-records.html","Hudson's Bay Company Records"],["military-records.html","Military Records"],["passenger-lists.html","Passenger Lists"],["research-ethics.html","Research Ethics and Respectful Practice"],["indigenous-case-studies.html","Indigenous Case Studies"]],dividers:["metis-resources.html","passenger-lists.html"]},{name:"Research Services",path:"research-services.html",id:"hr-services-menu",links:[["research-services.html","Explore Research Services"],["research-packages.html","Research Packages"],["research-guides.html","Research Guides"]],dividers:["research-services.html"]},{name:"About",path:"about.html",id:"hr-about-menu",links:[["about.html","About Me"],["privacy-policy.html","Privacy Policy"],["research-service-terms.html","Research Service Terms"],["digital-purchases.html","Digital Purchases & Refunds"]],dividers:["about.html"]}];const footer=document.querySelector("footer");if(footer&&!footer.querySelector(".hr-policy-links")){const links=document.createElement("nav");links.className="hr-policy-links";links.setAttribute("aria-label","Business policies");[["privacy-policy.html","Privacy Policy"],["research-service-terms.html","Research Service Terms"],["digital-purchases.html","Digital Purchases & Refunds"]].forEach(([href,label])=>{const a=document.createElement("a");a.href=href;a.textContent=label;links.append(a)});(footer.querySelector(".hr-wrap")||footer).append(links)}const nav=document.querySelector("header nav");if(!nav)return;const current=location.pathname.split("/").pop();const controls=[];for(const group of groups){const link=nav.querySelector('a[href="'+group.path+'"]');if(!link)continue;const wrap=document.createElement("div");wrap.className="hr-resource-dropdown";link.before(wrap);wrap.append(link);const btn=document.createElement("button");btn.type="button";btn.className="hr-dropdown-toggle";btn.textContent="▾";btn.setAttribute("aria-label","Expand "+group.name);btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls",group.id);wrap.append(btn);const menu=document.createElement("div");menu.className="hr-dropdown-menu";menu.id=group.id;menu.hidden=true;group.links.forEach(([href,label])=>{const a=document.createElement("a");a.href=href;a.textContent=label;if(group.dividers.includes(href))a.className="hr-dropdown-divider";if(href===current)a.setAttribute("aria-current","page");menu.append(a)});wrap.append(menu);const set=open=>{if(open)controls.forEach(close=>{if(close!==set)close(false)});menu.hidden=!open;btn.setAttribute("aria-expanded",String(open));btn.setAttribute("aria-label",(open?"Collapse":"Expand")+" "+group.name)};controls.push(set);btn.addEventListener("click",()=>set(menu.hidden));wrap.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")set(true)});wrap.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"&&!wrap.contains(document.activeElement))set(false)});wrap.addEventListener("focusout",e=>{if(!wrap.contains(e.relatedTarget))set(false)});wrap.addEventListener("keydown",e=>{if(e.key==="Escape"){set(false);btn.focus()}});document.addEventListener("click",e=>{if(!wrap.contains(e.target))set(false)});}})();
/* Page-specific artwork placement. Existing Where to Begin border is retained. */
(()=>{
 const page=location.pathname.split("/").pop()||"index.html";
 const vine="floral",vl="floral-vertical-left",vr="floral-vertical-right",cl="floral-corner-left",cr="floral-corner-right",horizontal="floral-horizontal";
 const plans={
  
  
  "research-services.html":{cap:1320,left:[vine],right:[vine]},
  "research-packages.html":{cap:1320,left:[vine],right:[vine]},
  "research-guides.html":{cap:1320,left:[vine],right:[vine]},
  "presentations.html":{cap:1320,left:["fiddle"],right:["fiddle"],large:true,single:true},
  "about.html":{target:".about-content",cap:1120,left:[vine],right:[vine]},
  "census-records.html":{cap:1320,left:[vine],right:[vine]},
  
  "mothers-of-resistance.html":{cap:1320,left:[vine],right:[vine]},
  
  
  "military-records.html":{cap:1320,left:[vine],right:[vine]},
  
  "research-ethics.html":{cap:1120,left:[vine],right:[vine]},
  "indigenous-case-studies.html":{cap:1200,left:[vine],right:[vine]}
 };

 // Revised, individually anchored artwork for the eight requested pages.
 const revised={
  "index.html":{intro:".hr-welcome",left:["fiddle"],right:["fiddle"],size:540,home:true},
  "metis-resources.html":{intro:".resource-intro",left:["fiddle"],right:["fiddle"],size:560,flowers:".resource-directory"},
  "red-river-ancestry.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".census-section"},
  "metis-scrip.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".census-section"},
  "hbc-records.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".census-section"},
  "passenger-lists.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".census-section"},
  "presentations.html":{intro:".presentations-intro",left:["fiddle"],right:["fiddle"],size:630}
 };
 if(revised[page]){
  const p=revised[page],main=document.querySelector("main"),intro=main?.querySelector(p.intro);
  if(!main||!intro)return;
  if(getComputedStyle(main).position==="static")main.style.position="relative";
  main.style.isolation="isolate";
  const layer=document.createElement("div");
  layer.setAttribute("aria-hidden","true");
  layer.style.cssText="position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;opacity:.15";
  for(const child of Array.from(main.children)){
   if(getComputedStyle(child).position==="static")child.style.position="relative";
   // Preserve existing banner and section styles, putting content above decoration.
   if(getComputedStyle(child).zIndex==="auto")child.style.zIndex="1";
  }
  main.prepend(layer);
  const src=n=>"images/"+(n===vine?"imagesdot-art-floral-vine.png":"dot-art-"+n+".png")+(n.startsWith("floral-")?"?v=20261210-2":"");
  let lastKey="";
  function draw(){
   const vw=document.documentElement.clientWidth,m=main.getBoundingClientRect(),r=intro.getBoundingClientRect();
   const sections=p.flowers?Array.from(main.querySelectorAll(p.flowers)):[];
   const fs=sections[0]?.getBoundingClientRect(),fe=sections.at(-1)?.getBoundingClientRect();
   const key=[vw,m.width,m.height,r.left,r.top-m.top,r.height,fs?.top-m.top,fe?.bottom-m.top].map(x=>Math.round(x||0)).join(":");
   if(key===lastKey)return;lastKey=key;layer.replaceChildren();layer.hidden=vw<1100;if(layer.hidden)return;
   const image=(name,x,y,w,angle)=>{
    const img=document.createElement("img");img.src=src(name);img.alt="";img.decoding="async";
    img.style.cssText="position:absolute;display:block;width:"+w+"px;height:auto;max-width:none;max-height:none;left:"+x+"px;top:"+y+"px;transform:translate(-50%,-50%) rotate("+angle+"deg);border:0;border-radius:0;box-shadow:none;margin:0;padding:0;mix-blend-mode:multiply";
    layer.append(img);
   };
   const leftGap=r.left,rightGap=vw-r.right;
   for(const side of ["left","right"]){
    const gap=side==="left"?leftGap:rightGap;
    const names=p[side];
    names.forEach((name,i)=>{
     let w=p.home?Math.min(p.size,vw*.32,Math.max(265,gap*1.36)):Math.min(p.size,vw*.42);
     if(name!=="fiddle")w=Math.min(w,Math.max(160,gap*1.12),name===horizontal?420:330);
     // Center in the white area; allow the illustration to extend underneath the adjacent content.
     const edgeOffset=page==="presentations.html"?35:0;
     const x=(p.home?(side==="left"?gap/2:vw-gap/2):(side==="left"?Math.max(w*.23,gap*.57)-edgeOffset:vw-Math.max(w*.23,gap*.57)+edgeOffset))-m.left;
     let y=r.top-m.top+r.height*.42+(p.animals&&i===1?Math.max(160,w*.49):0);
     if(page==="presentations.html")y+=55;
     if(p.home)y=r.top-m.top+r.height/2;
     const angle=name==="fiddle"?(side==="left"?-8:9):name===horizontal?(side==="left"?90:-90):0;
     image(name,x,y,w,angle);
     if(["index.html","red-river-ancestry.html","passenger-lists.html","hbc-records.html"].includes(page)){
      const img=layer.lastElementChild;
      const banner=document.querySelector(page==="index.html"?".hr-hero":page==="red-river-ancestry.html"?".red-river-banner":page==="hbc-records.html"?".hbc-banner":".passenger-banner");
      const keepBelowBanner=()=>{
       if(!img.isConnected||!banner||!img.naturalWidth)return;
       const rad=angle*Math.PI/180;
       const half=(w*Math.abs(Math.sin(rad))+w*img.naturalHeight/img.naturalWidth*Math.abs(Math.cos(rad)))/2;
       const minY=banner.getBoundingClientRect().bottom-main.getBoundingClientRect().top+half+10;
       const floralPage=page==="red-river-ancestry.html"||page==="passenger-lists.html"||page==="hbc-records.html";
       img.style.top=Math.max(y,minY,floralPage?half+10:0)+"px";
       if(floralPage){
        // Keep the entire floral within the decorative layer and the introductory white margin.
        const bounds=layer.getBoundingClientRect();
        const introBounds=intro.getBoundingClientRect();
        const left=side==="left";
        const gap=left?introBounds.left-bounds.left:bounds.right-introBounds.right;
        const fittedWidth=Math.min(w,Math.max(1,gap-20));
        img.style.width=fittedWidth+"px";
        img.style.left=(left?gap/2:bounds.width-gap/2)+"px";
        const fittedHalf=fittedWidth*img.naturalHeight/img.naturalWidth/2;
        img.style.top=Math.max(y,fittedHalf+10,banner.getBoundingClientRect().bottom-bounds.top+fittedHalf+10)+"px";
        // Avoid hiding the lower flower behind the first opaque resource panel.
        const first=main.querySelector(".census-section");
        if(first){
         const bottom=first.getBoundingClientRect().top-bounds.top-8;
         const maxWidth=Math.max(1,(bottom-10)*img.naturalWidth/img.naturalHeight);
         const finalWidth=Math.min(fittedWidth,maxWidth);
         const finalHalf=finalWidth*img.naturalHeight/img.naturalWidth/2;
         img.style.width=finalWidth+"px";
         img.style.top=Math.max(finalHalf+10,Math.min(parseFloat(img.style.top),bottom-finalHalf))+"px";
        }
       }
      };
      img.addEventListener("load",keepBelowBanner,{once:true});
      if(img.complete)keepBelowBanner();
     }
    });
   }
   if(fs&&fe){
    // Extend the floral rails from the first named section to the last, repeating as necessary.
    const edgeL=fs.left,edgeR=vw-fs.right;
    const start=fs.top-m.top,end=fe.bottom-m.top;
    for(const side of ["left","right"]){
     const gap=side==="left"?edgeL:edgeR;
     const railWidth=Math.min(235,Math.max(105,gap+35));
     const tile=Math.min(800,railWidth*3);
     const x=(side==="left"?Math.max(railWidth*.35,gap*.5):vw-Math.max(railWidth*.35,gap*.5))-m.left;
     for(let y=start+tile/2;y<end+tile/2;y+=tile)image(vine,x,y,tile,side==="left"?90:-90);
    }
   }
  }
  draw();window.addEventListener("resize",draw,{passive:true});window.addEventListener("load",draw,{once:true});
  if("ResizeObserver"in window){const ro=new ResizeObserver(draw);ro.observe(main);ro.observe(intro);}
  if(document.fonts?.ready)document.fonts.ready.then(draw);
  return;
 }
 const plan=plans[page];if(!plan)return;
 const target=document.querySelector(plan.target||"main");if(!target)return;
 if(getComputedStyle(target).position==="static")target.classList.add("hr-art-anchor");
 const rails=["left","right"].map(side=>{const el=document.createElement("div");el.className="hr-art-rail";el.setAttribute("aria-hidden","true");el.hidden=true;target.append(el);return{side,el}});
 const imagePath=name=>"images/"+(name===vine?"imagesdot-art-floral-vine.png":"dot-art-"+name+".png");
 if(plan.large){
  target.style.isolation="isolate";
  for(const child of Array.from(target.children)){
   if(child.classList.contains("hr-art-rail"))continue;
   if(child.matches("section,.hr-wrap,.policy-related,.resource-sequence")){if(getComputedStyle(child).position==="static")child.style.position="relative";child.style.zIndex="1";}
  }
  for(const {el} of rails){el.style.zIndex="0";el.style.mixBlendMode="normal";}
 }

 let last="";
 const layout=()=>{
  const vw=document.documentElement.clientWidth,r=target.getBoundingClientRect();
  const banner=Array.from(target.children).find(el=>el.matches("section[class*='banner'],.hr-hero"));
  const start=banner?Math.max(0,banner.getBoundingClientRect().bottom-r.top):0;
  const height=Math.max(0,target.clientHeight-start);
  const center=r.left+r.width/2,contentWidth=Math.min(plan.cap,Math.max(0,r.width-((r.width>plan.cap)?0:0)));
  const safeLeft=center-contentWidth/2,safeRight=center+contentWidth/2;
  const key=[vw,Math.round(r.left),Math.round(r.width),Math.round(start),Math.round(height)].join(":");if(key===last)return;last=key;
  for(const {side,el} of rails){
   const available=side==="left"?safeLeft:vw-safeRight;
   const names=plan[side];
   if(plan.large){
    const width=Math.min(540,Math.max(340,vw*.30));
    el.hidden=vw<1100||!names.length||height<100;
    if(el.hidden)continue;
    const sideIndex=side==="left"?0:1;
    const count=plan.counts?plan.counts[sideIndex]:1;
    const artWidth=Math.min(width*.98,Math.max(330,height*1.15/count));
    const tileHeight=Math.min(height/count,artWidth*.82);
    const inward=Math.min(width*.54,Math.max(100,width-available+12));
    const edge=side==="left"?Math.max(0,safeLeft-width+inward):Math.min(vw-width,safeRight-inward);
    el.style.top=start+"px";el.style.height=height+"px";el.style.width=width+"px";el.style.left=(edge-r.left)+"px";
    el.style.justifyContent=count===1?"center":"space-around";
    el.replaceChildren();
    for(let i=0;i<count;i++){
     const name=names[i%names.length],tile=document.createElement("div"),img=document.createElement("img");
     tile.className="hr-art-tile";tile.style.height=tileHeight+"px";
     tile.style.setProperty("--art-width",artWidth+"px");
     tile.style.setProperty("--art-angle",(name==="fiddle"?(side==="left"?-12:12):(i%2===0?-7:8))+"deg");
     img.src=imagePath(name);img.alt="";img.decoding="async";tile.append(img);el.append(tile);
    }
    continue;
   }
   const width=Math.min(260,Math.max(0,available-12));
   el.hidden=vw<1100||width<65||height<100;if(el.hidden)continue;
   el.style.top=start+"px";el.style.height=height+"px";el.style.width=width+"px";
   el.style.left=(side==="left"?safeLeft-width-6-r.left:safeRight+6-r.left)+"px";
   el.replaceChildren();
   const floral=names.length===1&&names[0]===vine;
   const tileHeight=floral?width*3:Math.max(130,width*1.1);
   const count=floral?Math.ceil(height/tileHeight):plan.single?1:Math.max(names.length,Math.min(8,Math.floor(height/(tileHeight*1.9))));
   el.style.justifyContent=floral?"flex-start":"space-around";
   for(let i=0;i<count;i++){
    const name=names[i%names.length],tile=document.createElement("div"),img=document.createElement("img");
    tile.className="hr-art-tile";tile.style.height=tileHeight+"px";tile.style.setProperty("--art-width",(name===vine?width*3:width*.92)+"px");
    const angle=name===vine?(side==="left"?90:-90):name==="fiddle"?(side==="left"?-12:12):((i+(side==="right"?1:0))%3===0?-8:(i%3===1?7:0));
    tile.style.setProperty("--art-angle",angle+"deg");img.src=imagePath(name);img.alt="";img.decoding="async";tile.append(img);el.append(tile);
   }
  }
 };
 layout();window.addEventListener("resize",layout,{passive:true});window.addEventListener("load",layout,{once:true});
 if("ResizeObserver" in window)new ResizeObserver(layout).observe(target);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
})();
