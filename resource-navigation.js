(()=>{const groups=[{name:"Métis Resources",path:"metis-resources.html",id:"hr-resource-menu",links:[["metis-resources.html","Explore All Resources"],["census-records.html","Census Records"],["red-river-ancestry.html","Red River Ancestry Records"],["mothers-of-resistance.html","Mothers of Resistance"],["metis-scrip.html","Métis Scrip Records"],["hbc-records.html","Hudson's Bay Company Records"],["military-records.html","Military Records"],["passenger-lists.html","Passenger Lists"],["research-ethics.html","Research Ethics and Respectful Practice"],["indigenous-case-studies.html","Indigenous Case Studies"]],dividers:["metis-resources.html","passenger-lists.html"]},{name:"Research Services",path:"research-services.html",id:"hr-services-menu",links:[["research-services.html","Explore Research Services"],["research-packages.html","Research Packages"],["research-guides.html","Research Guides"]],dividers:["research-services.html"]},{name:"About",path:"about.html",id:"hr-about-menu",links:[["about.html","About Me"],["privacy-policy.html","Privacy Policy"],["research-service-terms.html","Research Service Terms"],["digital-purchases.html","Digital Purchases & Refunds"]],dividers:["about.html"]}];const footer=document.querySelector("footer");if(footer&&!footer.querySelector(".hr-policy-links")){const links=document.createElement("nav");links.className="hr-policy-links";links.setAttribute("aria-label","Business policies");[["privacy-policy.html","Privacy Policy"],["research-service-terms.html","Research Service Terms"],["digital-purchases.html","Digital Purchases & Refunds"]].forEach(([href,label])=>{const a=document.createElement("a");a.href=href;a.textContent=label;links.append(a)});(footer.querySelector(".hr-wrap")||footer).append(links)}const nav=document.querySelector("header nav");if(!nav)return;const current=location.pathname.split("/").pop();const controls=[];for(const group of groups){const link=nav.querySelector('a[href="'+group.path+'"]');if(!link)continue;const wrap=document.createElement("div");wrap.className="hr-resource-dropdown";link.before(wrap);wrap.append(link);const btn=document.createElement("button");btn.type="button";btn.className="hr-dropdown-toggle";btn.textContent="▾";btn.setAttribute("aria-label","Expand "+group.name);btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls",group.id);wrap.append(btn);const menu=document.createElement("div");menu.className="hr-dropdown-menu";menu.id=group.id;menu.hidden=true;group.links.forEach(([href,label])=>{const a=document.createElement("a");a.href=href;a.textContent=label;if(group.dividers.includes(href))a.className="hr-dropdown-divider";if(href===current)a.setAttribute("aria-current","page");menu.append(a)});wrap.append(menu);const set=open=>{if(open)controls.forEach(close=>{if(close!==set)close(false)});menu.hidden=!open;btn.setAttribute("aria-expanded",String(open));btn.setAttribute("aria-label",(open?"Collapse":"Expand")+" "+group.name)};controls.push(set);btn.addEventListener("click",()=>set(menu.hidden));wrap.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")set(true)});wrap.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"&&!wrap.contains(document.activeElement))set(false)});wrap.addEventListener("focusout",e=>{if(!wrap.contains(e.relatedTarget))set(false)});wrap.addEventListener("keydown",e=>{if(e.key==="Escape"){set(false);btn.focus()}});document.addEventListener("click",e=>{if(!wrap.contains(e.target))set(false)});}})();
/* Page-specific artwork placement. Existing Where to Begin border is retained. */
(()=>{
 const page=location.pathname.split("/").pop()||"index.html";
 const vine="floral",vl="floral-vertical-left",vr="floral-vertical-right",cl="floral-corner-left",cr="floral-corner-right",horizontal="floral-horizontal";
 // Draw only whole vine images. Use their intrinsic aspect ratio, not an assumed tile height.
 const vineAsset=new Image();
 vineAsset.src="images/imagesdot-art-floral-vine.png";
 const withVineRatio=callback=>{
  if(vineAsset.naturalWidth&&vineAsset.naturalHeight)callback(vineAsset.naturalWidth/vineAsset.naturalHeight);
  else vineAsset.addEventListener("load",()=>callback(vineAsset.naturalWidth/vineAsset.naturalHeight),{once:true});
 };
 const vineFit=(height,maxWidth,ratio)=>{
  const room=Math.max(0,height-24);
  if(room<100||maxWidth<30||!Number.isFinite(ratio)||ratio<=0)return null;
  const gap=12,preferred=maxWidth*ratio;
  const count=Math.max(1,Math.floor((room+gap)/(preferred+gap)));
  const length=Math.min(preferred,(room-(count-1)*gap)/count);
  return {count,length,width:length/ratio,gap,total:count*length+(count-1)*gap};
 };
 // Keep all decorative artwork clear of the navigation and contact sections.
 const safeBottom=rect=>{
  const stops=[...document.querySelectorAll(".resource-sequence,.hr-contact,footer")].map(el=>el.getBoundingClientRect().top).filter(y=>y>=rect.top);
  return Math.max(0,Math.min(rect.height,...stops.map(y=>y-rect.top))-24);
 };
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
  "red-river-ancestry.html":{intro:".hr-featured-resource",left:[cl],right:[cr],size:440,flowers:".hr-featured-resource",noVertical:true},
  "metis-scrip.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".hr-research-index",noVertical:true},
  "hbc-records.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".hr-research-index",noVertical:true},
  "passenger-lists.html":{intro:".census-intro",left:[cl],right:[cr],size:440,flowers:".hr-research-index",noVertical:true},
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
   const refit=["red-river-ancestry.html","hbc-records.html","passenger-lists.html","metis-scrip.html"].includes(page);
   const org=refit?main.querySelector(".hr-org-invitation"):null;
   const limit=Math.max(0,Math.min(safeBottom(m),org?org.getBoundingClientRect().top-m.top-12:Infinity));
   const key=[vw,m.width,m.height,limit,r.left,r.top-m.top,r.height,fs?.top-m.top,fe?.bottom-m.top].map(x=>Math.round(x||0)).join(":");
   if(key===lastKey)return;lastKey=key;layer.replaceChildren();layer.hidden=vw<1100||limit<100;layer.style.bottom="auto";layer.style.height=limit+"px";if(layer.hidden)return;
   const image=(name,x,y,w,angle)=>{
    const img=document.createElement("img");img.src=src(name);img.alt="";img.decoding="async";
    img.style.cssText="position:absolute;display:block;width:"+w+"px;height:auto;max-width:none;max-height:none;left:"+x+"px;top:"+y+"px;transform:translate(-50%,-50%) rotate("+angle+"deg);border:0;border-radius:0;box-shadow:none;margin:0;padding:0;mix-blend-mode:multiply";
    layer.append(img);
   };
   if(refit){
    const content=fs||r;
    const left=Math.max(0,Math.min(r.left,content.left)-m.left),right=Math.max(0,m.right-Math.max(r.right,content.right));
    const width=Math.min(330,left-24,right-24);
    const top=Math.max(8,r.top-m.top),end=Math.min(limit,fe?fe.bottom-m.top:r.bottom-m.top);
    if(width<50||end-top<60)return;
    const drawKey=key;
    const assets=[cl,cr].map(name=>{const img=new Image();img.src=src(name);return img;});
    Promise.all(assets.map(img=>img.decode())).then(()=>{
     if(lastKey!==drawKey||!layer.isConnected)return;
     const ratio=Math.max(...assets.map(img=>img.naturalHeight/img.naturalWidth));
     const w=Math.min(width,(end-top-12)/ratio);
     if(w<40)return;
     const h=w*ratio;
     image(cl,left/2,top+h/2,w,0);image(cr,m.width-right/2,top+h/2,w,0);
     if(p.noVertical)return;
     const start=top+h+16;
     withVineRatio(vratio=>{
      if(lastKey!==drawKey||!layer.isConnected)return;
      const fit=vineFit(end-start,Math.min(235,left-24,right-24),vratio);if(!fit)return;
      const first=start+(end-start-fit.total)/2+fit.length/2;
      for(const side of ["left","right"])for(let i=0;i<fit.count;i++)image(vine,side==="left"?left/2:m.width-right/2,first+i*(fit.length+fit.gap),fit.length,side==="left"?90:-90);
     });
    }).catch(()=>{});
    return;
   }
   const leftGap=r.left,rightGap=vw-r.right;
   const pair=[];
   const banner=document.querySelector("main .hr-hero,section[class*='banner']");
   const bounds=layer.getBoundingClientRect();
   const floor=Math.max(10,banner?banner.getBoundingClientRect().bottom-bounds.top+10:10);
   const fitted= [ "red-river-ancestry.html","passenger-lists.html","hbc-records.html","metis-scrip.html" ].includes(page);
   const alignPair=()=>{
    if(pair.length!==p.left.length+p.right.length||pair.some(a=>!a.img.isConnected||!a.img.naturalWidth))return;
    const measured=pair.map(a=>{
     const ratio=a.img.naturalHeight/a.img.naturalWidth,rad=a.angle*Math.PI/180;
     let w=a.w;
     if(fitted){
      const gap=a.side==="left"?r.left-bounds.left:bounds.right-r.right;
      w=Math.min(w,Math.max(1,gap-20));
      if(page==="metis-scrip.html"&&fs)w=Math.min(w,Math.max(1,(a.side==="left"?fs.left-bounds.left:bounds.right-fs.right)-20));
      if(fs)w=Math.min(w,Math.max(1,(fs.top-bounds.top-8-floor)/ratio));
      a.img.style.left=(a.side==="left"?gap/2:bounds.width-gap/2)+"px";
     }
     const verticalFactor=Math.abs(Math.sin(rad))+ratio*Math.abs(Math.cos(rad));
     w=Math.min(w,Math.max(0,limit-floor)/verticalFactor);
     a.img.style.width=w+"px";
     const half=w*(Math.abs(Math.sin(rad))+ratio*Math.abs(Math.cos(rad)))/2;
     // Align actual coloured artwork, not the unequal white padding in the PNGs.
     let inkTop=-half;
     try{
      const canvas=document.createElement("canvas"),scale=Math.min(1,600/a.img.naturalWidth,600/a.img.naturalHeight);
      canvas.width=Math.max(1,Math.round(a.img.naturalWidth*scale));
      canvas.height=Math.max(1,Math.round(a.img.naturalHeight*scale));
      const ctx=canvas.getContext("2d",{willReadFrequently:true});
      ctx.drawImage(a.img,0,0,canvas.width,canvas.height);
      const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
      let min=Infinity;
      for(let py=0;py<canvas.height;py++)for(let px=0;px<canvas.width;px++){
       const k=(py*canvas.width+px)*4;
       if(data[k+3]<40||Math.min(data[k],data[k+1],data[k+2])>225)continue;
       const dx=(px/canvas.width-.5)*w,dy=(py/canvas.height-.5)*w*ratio;
       min=Math.min(min,dx*Math.sin(rad)+dy*Math.cos(rad));
      }
      if(Number.isFinite(min))inkTop=min;
     }catch(e){}
     return {...a,half,inkTop};
    });
    let top=Math.max(floor,Math.min(...measured.map(a=>a.y+a.inkTop)));
    if(fitted&&fs)top=Math.max(floor,Math.min(top,fs.top-bounds.top-8-2*Math.max(...measured.map(a=>a.half))));
    // Align visible tops while fitting the complete image rectangles inside the safe zone.
    const earliest=Math.max(...measured.map(a=>floor+a.half+a.inkTop));
    const latest=Math.min(...measured.map(a=>limit-a.half+a.inkTop));
    if(latest<earliest){for(const a of measured){a.img.style.top=((floor+limit)/2)+"px";a.img.style.visibility=limit>floor?"visible":"hidden";}return;}
    top=Math.max(earliest,Math.min(top,latest));
    for(const a of measured){a.img.style.top=(top-a.inkTop)+"px";a.img.style.visibility="visible";}
   };
   for(const side of ["left","right"]){
    const gap=side==="left"?leftGap:rightGap;
    p[side].forEach(name=>{
     let w=p.home?Math.min(p.size,vw*.32,Math.max(265,gap*1.36)):Math.min(p.size,vw*.42);
     if(name!=="fiddle")w=Math.min(w,Math.max(160,gap*1.12),name===horizontal?420:330);
     const edgeOffset=page==="presentations.html"?35:0;
     const x=(p.home?(side==="left"?gap/2:vw-gap/2):(side==="left"?Math.max(w*.23,gap*.57)-edgeOffset:vw-Math.max(w*.23,gap*.57)+edgeOffset))-m.left;
     let y=r.top-m.top+r.height*.42;
     if(page==="presentations.html")y+=55;
     if(p.home)y=r.top-m.top+r.height/2;
     const angle=name==="fiddle"?(side==="left"?-8:9):name===horizontal?(side==="left"?90:-90):0;
     image(name,x,y,w,angle);
     const img=layer.lastElementChild;
     img.style.visibility="hidden";
     pair.push({img,w,y,angle,side});
     img.addEventListener("load",alignPair,{once:true});
    });
   }
   alignPair();
   if(fs&&fe){
    // Fit complete, centered vines within the available margins and section height.
    const edgeL=fs.left,edgeR=vw-fs.right;
    const start=Math.max(0,fs.top-m.top),end=Math.min(limit,fe.bottom-m.top);
    const drawKey=key;
    withVineRatio(ratio=>{
     if(lastKey!==drawKey||!layer.isConnected)return;
     const maxWidth=Math.min(235,edgeL-24,edgeR-24);
     const fit=vineFit(end-start,maxWidth,ratio);if(!fit)return;
     const first=start+(end-start-fit.total)/2+fit.length/2;
     for(const side of ["left","right"]){
      const x=(side==="left"?edgeL/2:vw-edgeR/2)-m.left;
      for(let i=0;i<fit.count;i++)image(vine,x,first+i*(fit.length+fit.gap),fit.length,side==="left"?90:-90);
     }
    });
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
  const height=Math.max(0,Math.min(target.clientHeight,safeBottom(r))-start);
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
   if(floral){
    const drawKey=key;
    withVineRatio(ratio=>{
     if(last!==drawKey||!el.isConnected||el.hidden)return;
     const fit=vineFit(height,width-4,ratio);if(!fit)return;
     el.replaceChildren();el.style.justifyContent="center";el.style.gap=fit.gap+"px";
     for(let i=0;i<fit.count;i++){
      const tile=document.createElement("div"),img=document.createElement("img");
      tile.className="hr-art-tile";tile.style.height=fit.length+"px";
      tile.style.setProperty("--art-width",fit.length+"px");
      tile.style.setProperty("--art-angle",(side==="left"?90:-90)+"deg");
      img.src=imagePath(vine);img.alt="";img.decoding="async";tile.append(img);el.append(tile);
     }
    });
    continue;
   }
   const tileHeight=Math.max(130,width*1.1);
   const count=plan.single?1:Math.max(names.length,Math.min(8,Math.floor(height/(tileHeight*1.9))));
   el.style.justifyContent="space-around";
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
