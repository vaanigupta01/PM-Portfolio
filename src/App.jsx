import { useState, useEffect, useRef } from "react";
const SS = {
  vaani:"/images/vaani.jpg", collDash1:"/images/coll-dash-1.jpg", collDash2:"/images/coll-dash-2.jpg",
  collDash3:"/images/coll-dash-3.jpg", collDash4:"/images/coll-dash-4.jpg",
  unitEco1:"/images/unit-eco-1.jpg", unitEco2:"/images/unit-eco-2.jpg", unitEco3:"/images/unit-eco-3.jpg",
  casaFirstScreen:"/images/casa-first-screen.jpg", casaOnboard:"/images/casa-onboard.jpg",
  casaEvents:"/images/casa-events.jpg", casaEvDetail:"/images/casa-ev-detail.jpg",
  casaPerks:"/images/casa-perks.jpg", casaBlog:"/images/casa-blog.jpg",
  casaCrm1:"/images/casa-crm-1.jpg", casaCrm2:"/images/casa-crm-2.jpg",
  casaCrm3:"/images/casa-crm-3.jpg", casaCrm4:"/images/casa-crm-4.jpg",
  parentHome:"/images/parent-home.jpg", parentHome2:"/images/parent-home2.jpg",
  parentPay:"/images/parent-pay.jpg", outpassTenant:"/images/outpass-tenant.jpg",
  outpassDetail:"/images/outpass-detail.jpg",
  lmsDash:"/images/lms-dash.jpg", lmsRecord:"/images/lms-record.jpg",
  lmsHistory:"/images/lms-history.jpg", lmsManage:"/images/lms-manage.jpg",
  b2b1:"/images/b2b-crm-1.jpg", b2b2:"/images/b2b-crm-2.jpg",
  readersHub:"/images/readers-hub.jpg", upgradCard:"/images/upgrad-card.jpg",
  vasServices:"/images/vas-services.jpg", acadza:"/images/acadza.jpg",
  smartprep:"/images/smartprep.jpg",
  compGridHooliv:"/images/comp-grid-hooliv.jpg", compGridWedding:"/images/comp-grid-wedding.jpg",
  roomAlloc:"/images/room-alloc.jpg",
  bookR:"/images/BookR Landing.jpg", vasList:"/images/VAS List.jpg",
};

// ─── LOGOS ────────────────────────────────────────────────────────────────────
function LogoSVG({tool,size=22}){
  const BASE="https://unpkg.com/@lobehub/icons-static-svg@latest/icons/";
  const logos={
    "ChatGPT": BASE+"openai.svg",
    "Claude":  BASE+"claude-color.svg",
    "v0":      BASE+"v0.svg",
    "Replit":  BASE+"replit-color.svg",
    "Notion":  BASE+"notion.svg",
    "Figma":   "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    "Bolt":    "https://cdn.brandfetch.io/idD1YVU3LM/theme/dark/icon.svg?c=1dxbfHSJFAPEGdCLU4o5B",
    "Genspark":"https://www.genspark.ai/favicon.ico",
    "GoogleSheets":"https://www.gstatic.com/images/branding/product/1x/sheets_2020q4_48dp.png",
    "GoogleSlides":"https://www.gstatic.com/images/branding/product/1x/slides_2020q4_48dp.png",
    "GoogleDrive": "https://www.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png",
    "LinkedIn":"https://content.linkedin.com/content/dam/me/business/en-us/amp/brand-site/v2/bg/LI-Bug.svg.original.svg",
    "Excel":   "https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/assets/brand-icons/product/svg/excel_48x1.svg",
  };
  const src=logos[tool];
  const bg=["Notion","v0","LinkedIn"].includes(tool)?"#FFF":"#FFF";
  return(
    <div title={tool} style={{width:size,height:size,borderRadius:size*.26,background:bg,border:"1px solid var(--rule)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
      {src
        ? <img src={src} alt={tool} style={{width:size*.72,height:size*.72,objectFit:"contain",display:"block"}}
            onError={e=>{e.target.style.display="none";e.target.parentElement.innerHTML=`<span style="font-size:${size*.45}px;font-weight:700;color:#888">${tool[0]||"?"}</span>`;}}/>
        : <span style={{fontSize:size*.45,fontWeight:700,color:"#888"}}>{tool?.[0]||"?"}</span>
      }
    </div>
  );
}
function LogoRow({tools,size=22,gap=7,style={}}){return <div style={{display:"flex",flexWrap:"wrap",gap,alignItems:"center",...style}}>{tools.map(t=><LogoSVG key={t} tool={t} size={size}/>)}</div>;}

// ─── TAGS ─────────────────────────────────────────────────────────────────────
const TC={plum:{bg:"rgba(155,45,94,.09)",fg:"#9B2D5E",bd:"rgba(155,45,94,.28)"},forest:{bg:"rgba(42,92,74,.09)",fg:"#2A5C4A",bd:"rgba(42,92,74,.26)"},coral:{bg:"rgba(216,93,58,.10)",fg:"#C45A32",bd:"rgba(216,93,58,.28)"}};
const TM={"Product Strategy":"plum","Decision Intelligence":"plum","AI Assistant":"plum","Field Sales":"forest","Analytics & Intelligence":"plum","Strategic Discovery":"plum","Discovery-Led":"plum","Consumer App":"forest","CRM":"forest","External Client":"forest","Retention & Trust":"forest","Engagement & VAS":"forest","Operations & Internal Tools":"coral","Operations":"coral","0→1":"coral","Personal Product Work":"coral","Research Stage":"coral"};
function Tag({label}){const c=TC[TM[label]||"coral"];return <span style={{display:"inline-block",fontFamily:"var(--label)",fontSize:10.5,letterSpacing:".8px",textTransform:"uppercase",fontWeight:600,padding:"4px 11px",borderRadius:20,marginRight:6,marginBottom:6,background:c.bg,color:c.fg,border:`1px solid ${c.bd}`}}>{label}</span>;}

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useParallax(){
  const[y,setY]=useState(0);
  useEffect(()=>{
    let r=null;
    const fn=()=>{if(r)return;r=requestAnimationFrame(()=>{setY(window.scrollY);r=null;});};
    window.addEventListener("scroll",fn,{passive:true});
    return()=>{window.removeEventListener("scroll",fn);if(r)cancelAnimationFrame(r);};
  },[]);
  return y;
}
function ParallaxLayer({speed=0.2,children,style={}}){
  const y=useParallax();
  return <div style={{transform:`translate3d(0,${y*speed}px,0)`,willChange:"transform",...style}}>{children}</div>;
}
function useInView(t=0.12){
  const ref=useRef(null);
  useEffect(()=>{
    const el=ref.current;if(!el)return;
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add("vis");obs.unobserve(el);}},{threshold:t});
    obs.observe(el);return()=>obs.disconnect();
  },[]);
  return ref;
}
// True once the element is within `margin` px of the viewport. Uses its on-page position rather than
// IntersectionObserver, because several embeds sit inside clipped/animated cards that IO reports as never visible.
const nearWatchers=new Set();let nearTick=false;
function runNear(){nearTick=false;const vh=window.innerHeight;nearWatchers.forEach(w=>w(vh));}
function queueNear(){if(!nearTick){nearTick=true;requestAnimationFrame(runNear);}}
if(typeof window!=="undefined"){window.addEventListener("scroll",queueNear,{passive:true,capture:true});window.addEventListener("resize",queueNear,{passive:true});}
function useNear(margin=500){
  const ref=useRef(null);
  const[near,setNear]=useState(false);
  useEffect(()=>{
    if(near)return;
    const check=vh=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();
      if(r.top<vh+margin&&r.bottom>-margin){nearWatchers.delete(check);setNear(true);}};
    nearWatchers.add(check);check(window.innerHeight);
    const t=setTimeout(queueNear,600); // re-check after entrance animations settle
    return()=>{nearWatchers.delete(check);clearTimeout(t);};
  },[near,margin]);
  return[ref,near];
}
// Renders a same-sized empty box until the visitor scrolls near, then the real iframe — keeps heavy embeds off the first page load.
function LazyIframe(props){
  const[ref,near]=useNear();
  if(near)return <iframe {...props}/>;
  const{className,style}=props;
  return <div ref={ref} className={className} style={style} aria-hidden="true"/>;
}
// Same idea for videos: show the poster (or an empty box) until near.
function LazyVideo({poster,style,children,...rest}){
  const[ref,near]=useNear();
  if(near)return <video poster={poster} style={style} {...rest}>{children}</video>;
  return poster?<img ref={ref} src={poster} alt="" loading="lazy" style={{...style,objectFit:style?.objectFit||"cover"}}/>:<div ref={ref} style={style}/>;
}
function useToast(){const[m,setM]=useState(null);const show=x=>{setM(x);setTimeout(()=>setM(null),2200);};return[m,show];}
function copyEmail(show){navigator.clipboard.writeText("vaanigupta01@gmail.com").then(()=>show("Copied to clipboard ✓")).catch(()=>show("vaanigupta01@gmail.com"));}

function AutoCarousel({images,interval=2600}){
  const[i,setI]=useState(0);
  useEffect(()=>{if(images.length<=1)return;const t=setInterval(()=>setI(x=>(x+1)%images.length),interval);return()=>clearInterval(t);},[images.length,interval]);
  if(!images.length)return null;
  return(
    <div style={{position:"relative",width:"100%",height:"100%",overflow:"hidden"}}>
      {images.map((src,x)=><img key={x} src={src} alt="" loading={x===0?"eager":"lazy"} fetchPriority={x===0?"high":"auto"} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"top",opacity:x===i?1:0,transition:"opacity .7s ease"}}/>)}
      {images.length>1&&<div style={{position:"absolute",bottom:8,left:"50%",transform:"translateX(-50%)",display:"flex",gap:4,zIndex:2}}>{images.map((_,x)=><div key={x} style={{width:x===i?14:5,height:5,borderRadius:3,background:x===i?"white":"rgba(255,255,255,.45)",transition:"width .3s"}}/>)}</div>}
    </div>
  );
}
function Arrow(){return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const GlobalCSS=()=><style>{`
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{--iv:#FAF7F1;--cream:#F1ECE2;--paper:#FFF;--ink:#221D19;--ink-mid:#52483F;--ink-mu:#8C8073;--rule:#E5DDD0;--plum:#9B2D5E;--plum-d:rgba(155,45,94,.08);--plum-b:rgba(155,45,94,.25);--forest:#2A5C4A;--coral:#C45A32;--gold:#8C6A1E;--h:'Fraunces',Georgia,serif;--l:'Space Grotesk',sans-serif;--b:'Inter',sans-serif;}
html{scroll-behavior:smooth;}body{font-family:var(--b);background:var(--iv);color:var(--ink);line-height:1.65;overflow-x:hidden;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-track{background:var(--cream);}::-webkit-scrollbar-thumb{background:var(--plum);border-radius:2px;}
html,body{max-width:100vw;overflow-x:hidden;} //
#hero-section{contain:layout paint;}         // Hard containment boundary forced on the whole page, not just the hero
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes bF1{0%,100%{transform:translate(0,0)scale(1)}33%{transform:translate(36px,-26px)scale(1.06)}66%{transform:translate(-18px,14px)scale(.95)}}
@keyframes bF2{0%,100%{transform:translate(0,0)}33%{transform:translate(-26px,20px)scale(.96)}66%{transform:translate(20px,-12px)scale(1.04)}}
@keyframes gF{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes sUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes tIn{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes aN{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
@keyframes fIn{from{opacity:0}to{opacity:1}}
@keyframes phBlRot{0%{border-radius:60% 40% 53% 47%/54% 47% 53% 46%}25%{border-radius:44% 56% 38% 62%/48% 52% 48% 52%}50%{border-radius:38% 62% 60% 40%/52% 44% 56% 48%}75%{border-radius:52% 48% 44% 56%/38% 60% 40% 62%}100%{border-radius:60% 40% 53% 47%/54% 47% 53% 46%}}
@keyframes meshDrift{0%,100%{transform:translate(0,0) scale(1.1)}33%{transform:translate(-30px,20px) scale(1.15)}66%{transform:translate(20px,-15px) scale(1.08)}}
@keyframes spin{to{transform:rotate(360deg)}}
.hero-mesh{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;background:radial-gradient(ellipse 55% 65% at 8% 25%,rgba(155,45,94,.28) 0%,transparent 70%),radial-gradient(ellipse 50% 60% at 92% 75%,rgba(42,92,74,.22) 0%,transparent 65%),radial-gradient(ellipse 40% 35% at 58% 8%,rgba(196,90,50,.18) 0%,transparent 55%);animation:meshDrift 22s ease-in-out infinite;}
.iv{opacity:0;transform:translateY(18px);transition:opacity .55s ease,transform .55s ease;}.iv.vis{opacity:1;transform:translateY(0);}
nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:16px 56px;display:flex;justify-content:space-between;align-items:center;background:rgba(250,247,241,.78);backdrop-filter:blur(18px);border-bottom:1px solid var(--rule);transition:all .3s;flex-wrap:nowrap;width:100%;}
nav.sc{background:rgba(250,247,241,.95);padding:12px 56px;}
nav.nav-hidden{transform:translateY(-100%);}
.nl{font-family:var(--h);font-size:21px;font-weight:600;color:var(--ink);}.nl span{color:var(--plum);font-style:italic;}
.nlinks-desktop{display:flex;gap:30px;align-items:center;}
.na{font-family:var(--l);font-size:12px;letter-spacing:.5px;text-transform:uppercase;font-weight:500;color:var(--ink-mu);text-decoration:none;cursor:pointer;transition:color .2s;}.na:hover{color:var(--plum);}
.nc{background:var(--ink);color:var(--iv);padding:9px 20px;border-radius:30px;font-family:var(--l);font-size:12px;letter-spacing:.5px;text-transform:uppercase;font-weight:500;cursor:pointer;border:none;text-decoration:none;transition:all .2s;}.nc:hover{background:var(--plum);}
.toast{position:fixed;bottom:36px;left:50%;transform:translate(-50%,0);background:var(--ink);color:var(--iv);padding:12px 22px;border-radius:30px;font-size:13px;font-weight:500;z-index:300;animation:tIn .25s ease;box-shadow:0 12px 32px rgba(0,0,0,.2);}
.hero{min-height:94vh;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;padding:108px 64px 56px;gap:64px;position:relative;overflow:hidden;background:transparent;}
.blob{position:absolute;border-radius:50%;filter:blur(64px);pointer-events:none;}
.blob1{width:620px;height:620px;background:radial-gradient(circle,rgba(155,45,94,.42)0%,transparent 68%);top:-160px;right:-80px;animation:bF1 16s ease-in-out infinite;}
.blob2{width:520px;height:520px;background:radial-gradient(circle,rgba(42,92,74,.36)0%,transparent 68%);bottom:-140px;left:20px;animation:bF2 20s ease-in-out infinite;}
.blob3{width:360px;height:360px;background:radial-gradient(circle,rgba(196,90,50,.32)0%,transparent 68%);top:40%;left:42%;animation:bF1 24s ease-in-out infinite;animation-delay:-9s;}
.hey{font-family:var(--l);font-size:11.5px;letter-spacing:2.5px;text-transform:uppercase;color:var(--plum);margin-bottom:14px;display:flex;align-items:center;gap:9px;font-weight:600;}.hey::before{content:'';display:block;width:24px;height:1.5px;background:var(--plum);}
.hh{font-family:var(--h);font-size:clamp(34px,4vw,54px);font-weight:600;line-height:1.08;color:var(--ink);margin-bottom:18px;letter-spacing:-1px;}.hh em{font-style:italic;color:var(--plum);font-weight:500;}
.hs{font-size:15px;line-height:1.8;color:var(--ink-mid);margin-bottom:28px;font-weight:300;max-width:480px;}
.hm{display:grid;grid-template-columns:repeat(2,1fr);gap:11px;}
.hmt{background:var(--paper);border:1px solid var(--rule);border-radius:14px;padding:16px 18px;transition:border-color .2s,transform .2s;}.hmt:hover{border-color:var(--plum-b);transform:translateY(-2px);}
.hmn{font-family:var(--h);font-size:30px;font-weight:600;color:var(--plum);line-height:1;margin-bottom:3px;}.hml{font-size:11px;color:var(--ink-mu);font-family:var(--l);letter-spacing:.3px;}
.ph{position:relative;}.ph-fr{position:relative;width:100%;max-width:400px;margin:0 auto;}
.ph-bl{position:absolute;inset:-18px;background:linear-gradient(135deg,rgba(155,45,94,.14),rgba(42,92,74,.1));border-radius:60% 40% 53% 47%/54% 47% 53% 46%;animation:gF 7s ease-in-out infinite,phBlRot 18s linear infinite;}
.ph-in{position:relative;z-index:1;border-radius:18px;overflow:hidden;aspect-ratio:3/4;box-shadow:0 26px 52px rgba(34,29,25,.16);border:1px solid var(--rule);}
.ph-in img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block;}
.ph-q{position:absolute;bottom:-18px;left:-28px;z-index:2;background:var(--ink);border:1px solid rgba(255,255,255,.08);padding:16px 20px;border-radius:14px;max-width:248px;box-shadow:0 18px 40px rgba(34,29,25,.25);animation:gF 9s ease-in-out infinite;animation-delay:-4s;}
.ph-q p{font-family:var(--h);font-size:13px;font-style:italic;line-height:1.6;color:rgba(250,247,241,.92);font-weight:400;}
.ph-q span{display:block;margin-top:7px;font-size:10px;color:var(--coral);font-family:var(--l);letter-spacing:1.2px;text-transform:uppercase;}
.li-b{position:absolute;top:-14px;right:-14px;z-index:2;width:42px;height:42px;background:#FFF;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(34,29,25,.18);text-decoration:none;border:1px solid var(--rule);transition:transform .2s;}.li-b:hover{transform:scale(1.08);}.li-b svg{width:20px;height:20px;fill:#0077B5;}
.ov{font-family:var(--l);font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--plum);margin-bottom:10px;display:flex;align-items:center;gap:9px;font-weight:600;}.ov::after{content:'';width:34px;height:1.5px;background:var(--plum);}
.st{font-family:var(--h);font-size:clamp(28px,3.1vw,42px);font-weight:600;color:var(--ink);line-height:1.1;letter-spacing:-.6px;margin-bottom:36px;}.st em{font-style:italic;color:var(--plum);font-weight:500;}
.csg{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;}
.hgc{position:relative;border-radius:22px;overflow:hidden;cursor:pointer;aspect-ratio:4/5;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s ease;background:#1a1410;}.hgc.feat{grid-column:1/-1;aspect-ratio:21/9;}.hgc:hover{transform:translateY(-6px);box-shadow:0 36px 70px rgba(20,15,12,.32);}
.hgbg{position:absolute;inset:0;z-index:0;overflow:hidden;}.hgbg img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .7s cubic-bezier(.2,.8,.2,1);}.hgc:hover .hgbg img{transform:scale(1.08);}
.hgsc{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(to top,var(--sc,.9)0%,var(--sm,.55)38%,rgba(20,15,12,.08)64%,transparent 78%);transition:background .45s ease;}
.hgc:hover .hgsc{background:linear-gradient(to top,var(--sch,.97)0%,var(--smh,.82)52%,rgba(20,15,12,.32)76%,rgba(20,15,12,.05)100%);}
.hgpl{position:absolute;top:16px;left:16px;z-index:3;background:rgba(0,0,0,.55);backdrop-filter:blur(14px) saturate(1.4);border:1px solid rgba(255,255,255,.15);color:rgba(255,255,255,.95);padding:6px 16px;border-radius:30px;font-family:var(--l);font-size:11px;font-weight:500;letter-spacing:.3px;box-shadow:0 2px 12px rgba(0,0,0,.3);}.hgpl strong{color:#FFD98E;font-weight:700;}
.hgpv{position:absolute;top:16px;right:16px;z-index:3;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.2);}
.hghi{position:absolute;bottom:18px;right:20px;z-index:3;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.15);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;transition:opacity .3s;}.hgc:hover .hghi{opacity:0;}
.hgcon{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:22px 24px;}
.hgtags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;}
.hgtag{font-family:var(--l);font-size:9px;letter-spacing:1px;text-transform:uppercase;font-weight:700;padding:4px 11px;border-radius:20px;background:rgba(0,0,0,.6);backdrop-filter:blur(14px) saturate(1.6);color:rgba(255,255,255,.98);border:1px solid rgba(255,255,255,.12);box-shadow:0 1px 8px rgba(0,0,0,.35);}
.hgti{font-family:var(--h);font-size:26px;font-weight:600;color:white;line-height:1.12;letter-spacing:-.4px;text-shadow:0 2px 16px rgba(0,0,0,.3);}.feat .hgti{font-size:30px;}
.hgrv{max-height:0;opacity:0;overflow:hidden;transition:max-height .45s cubic-bezier(.2,.8,.2,1),opacity .3s ease,margin-top .45s ease;margin-top:0;}.hgc:hover .hgrv{max-height:260px;opacity:1;margin-top:12px;}
.hgde{font-size:12.5px;color:rgba(255,255,255,.82);line-height:1.65;font-weight:300;margin-bottom:12px;}.feat .hgde{font-size:13.5px;max-width:640px;}
.hgch{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px;}
.hgcp{display:inline-flex;align-items:center;gap:5px;background:rgba(0,0,0,.5);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.92);padding:5px 13px;border-radius:16px;font-size:10.5px;font-family:var(--l);font-weight:500;box-shadow:0 1px 6px rgba(0,0,0,.25);}
.hgft{display:flex;justify-content:space-between;align-items:center;gap:12px;}
.hgct{display:inline-flex;align-items:center;gap:7px;background:white;color:var(--ink);padding:10px 18px;border-radius:30px;font-family:var(--l);font-size:12px;font-weight:600;}.hgct svg{transition:transform .25s;}.hgc:hover .hgct svg{animation:aN .8s ease-in-out infinite;}
.hgtl{display:flex;gap:5px;}.hgto{width:22px;height:22px;border-radius:6px;background:white;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.15);}
.mg{display:block;}
.ag{display:grid;grid-template-columns:1fr 1fr;gap:18px;}
.mo{position:fixed;inset:0;z-index:200;background:rgba(34,29,25,.6);backdrop-filter:blur(8px);display:flex;align-items:flex-start;justify-content:center;padding:28px 18px;overflow-y:auto;animation:fIn .2s ease;}
.modal{background:var(--iv);border-radius:22px;width:100%;max-width:840px;position:relative;overflow:hidden;animation:sUp .28s ease;margin:auto;box-shadow:0 40px 90px rgba(0,0,0,.3);}
.mohe{height:230px;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:9px;padding:18px;background:var(--cream);}
.moc{position:fixed;top:40px;right:calc(50% - 452px);width:36px;height:36px;background:var(--paper);border:1px solid var(--rule);border-radius:50%;color:var(--ink);font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s;z-index:201;}.moc:hover{background:var(--plum);color:white;border-color:var(--plum);}
.mob{padding:36px 48px 48px;}
.moov{font-family:var(--l);font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:var(--plum);margin-bottom:8px;font-weight:600;}
.moti{font-family:var(--h);font-size:32px;font-weight:600;color:var(--ink);line-height:1.1;margin-bottom:5px;letter-spacing:-.4px;}
.mosu{font-size:13.5px;color:var(--ink-mu);margin-bottom:0;padding-bottom:0;border-bottom:none;}
.mose{margin-bottom:28px;}
.mosh{font-family:var(--h);font-size:18px;font-weight:600;color:var(--ink);margin-bottom:11px;display:flex;align-items:center;gap:9px;}.mosh::before{content:'';display:block;width:3px;height:16px;background:var(--plum);border-radius:2px;flex-shrink:0;}
.mot{font-size:14px;color:var(--ink-mid);line-height:1.8;font-weight:300;}.mot p{margin-bottom:12px;}.mot p:last-child{margin-bottom:0;}.mot strong{color:var(--ink);font-weight:600;}.mot em{color:var(--plum);font-style:italic;}
.moli{list-style:none;padding:0;margin:0;}.moli li{font-size:13.5px;color:var(--ink-mid);line-height:1.7;margin-bottom:7px;padding-left:16px;position:relative;font-weight:300;}.moli li::before{content:'';position:absolute;left:0;top:8px;width:5px;height:5px;background:var(--plum);border-radius:50%;}.moli li strong{color:var(--ink);font-weight:600;}
.imp{background:linear-gradient(135deg,rgba(42,92,74,.06),rgba(155,45,94,.04));border:1px solid rgba(42,92,74,.16);border-radius:13px;padding:18px 22px;}.imp p{font-size:14px;color:var(--ink-mid);line-height:1.8;}.imp strong{color:var(--forest);font-weight:600;}
.qual{background:rgba(184,134,46,.06);border:1px solid rgba(184,134,46,.18);border-radius:13px;padding:18px 22px;}.qual p{font-size:13.5px;color:var(--ink-mid);line-height:1.8;font-weight:300;}
.sol{background:rgba(155,45,94,.05);border:1px solid rgba(155,45,94,.16);border-radius:13px;padding:15px 19px;margin-top:6px;}.sol p{font-size:13.5px;color:var(--ink-mid);line-height:1.75;font-weight:300;}
.moss{display:grid;gap:8px;margin-top:10px;}.moss.t2{grid-template-columns:1fr 1fr;}.moss.t3{grid-template-columns:repeat(3,1fr);}
.ssw{border-radius:9px;overflow:hidden;border:1px solid var(--rule);}.ssw img{display:block;width:100%;height:auto;}
.molk{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px;}
.moln{display:inline-flex;align-items:center;gap:6px;padding:6px 14px 6px 6px;border-radius:28px;border:1px solid var(--rule);background:var(--paper);font-size:12px;font-family:var(--l);color:var(--ink-mu);text-decoration:none;transition:all .2s;cursor:pointer;}.moln:hover{border-color:var(--plum-b);color:var(--plum);}
.htbl{width:100%;border-collapse:collapse;font-size:12.5px;}.htbl th{background:var(--cream);color:var(--ink-mu);font-family:var(--l);font-size:9.5px;letter-spacing:1px;text-align:left;padding:7px 11px;border-bottom:1px solid var(--rule);text-transform:uppercase;}.htbl td{padding:8px 11px;color:var(--ink-mid);border-bottom:1px solid var(--rule);line-height:1.5;}
.hb{display:inline-block;padding:2px 8px;border-radius:9px;font-size:9.5px;font-family:var(--l);white-space:nowrap;}.hb.hi{background:rgba(42,92,74,.12);color:var(--forest);}.hb.me{background:rgba(184,134,46,.1);color:var(--gold);}.hb.lo{background:var(--cream);color:var(--ink-mu);}
.ms{font-size:10.5px;font-family:var(--l);color:var(--ink-mu);letter-spacing:.5px;margin-bottom:3px;text-transform:uppercase;font-weight:600;}
.emw{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--rule);background:var(--cream);}.emf{width:100%;border:none;display:block;}
.eml{position:absolute;top:10px;left:10px;z-index:2;background:rgba(34,29,25,.8);backdrop-filter:blur(6px);color:white;font-size:10px;font-family:var(--l);padding:4px 10px;border-radius:14px;display:flex;align-items:center;gap:6px;}
.emo{position:absolute;top:10px;right:10px;z-index:2;background:var(--paper);border:1px solid var(--rule);color:var(--ink-mu);font-size:10.5px;font-family:var(--l);padding:5px 12px;border-radius:14px;text-decoration:none;display:flex;align-items:center;gap:5px;transition:all .2s;}.emo:hover{border-color:var(--plum-b);color:var(--plum);}
.abg{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
.abph{border-radius:18px;overflow:hidden;border:1px solid var(--rule);aspect-ratio:3/4;box-shadow:0 22px 48px rgba(34,29,25,.13);}.abph img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block;}
.abq{position:absolute;bottom:-16px;right:-20px;background:var(--plum);padding:16px 20px;border-radius:13px;max-width:225px;box-shadow:0 14px 32px rgba(155,45,94,.25);}.abq p{font-size:12.5px;font-style:italic;line-height:1.6;color:rgba(255,255,255,.95);font-family:var(--h);}
.abtg{display:flex;flex-wrap:wrap;gap:7px;margin-top:18px;}
.abt{font-size:11.5px;font-family:var(--l);padding:5px 13px;border-radius:20px;background:var(--paper);border:1px solid var(--rule);color:var(--ink-mu);text-transform:uppercase;letter-spacing:.3px;}.abt.ft{background:var(--plum);color:white;border-color:var(--plum);font-weight:600;}
.abs{font-size:14.5px;color:var(--ink);font-weight:500;background:var(--paper);border-left:3px solid var(--plum);padding:14px 18px;border-radius:0 10px 10px 0;margin-bottom:14px;}
.kc{background:var(--paper);border:1px solid var(--rule);border-radius:18px;overflow:hidden;margin-top:18px;}
.kch{padding:24px 32px 18px;border-bottom:1px solid var(--rule);}
.kct{font-family:var(--h);font-size:19px;font-weight:600;color:var(--ink);margin-bottom:2px;letter-spacing:-.2px;}.kcs{font-size:11.5px;color:var(--ink-mu);font-family:var(--l);text-transform:uppercase;letter-spacing:.4px;}
.kcb{display:grid;grid-template-columns:1fr 1fr 1fr;}
.ks{padding:20px 24px;border-right:1px solid var(--rule);}.ks:last-child{border-right:none;background:var(--plum-d);}
.ksl{font-family:var(--l);font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--ink-mu);margin-bottom:9px;font-weight:600;}.ks:last-child .ksl{color:var(--plum);}
.kst{font-size:12.5px;color:var(--ink-mid);line-height:1.68;font-weight:300;}
.kli{list-style:none;padding:0;}.kli li{font-size:12px;color:var(--ink-mid);padding-left:13px;margin-bottom:4px;position:relative;line-height:1.5;font-weight:300;}.kli li::before{content:'·';position:absolute;left:0;color:var(--plum);font-size:15px;top:-2px;}
.wc{background:var(--paper);border:1px solid var(--rule);border-radius:18px;overflow:hidden;margin-top:18px;}
.wch{background:linear-gradient(135deg,rgba(155,45,94,.06),rgba(196,90,50,.04));padding:24px 32px 18px;border-bottom:1px solid var(--rule);display:flex;justify-content:space-between;align-items:flex-start;gap:20px;}
.wct{font-family:var(--h);font-size:19px;font-weight:600;color:var(--ink);letter-spacing:-.2px;margin-bottom:3px;}
.wcb{padding:20px 32px 28px;}.wca{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:14px;}
.wa{background:var(--cream);border:1px solid var(--rule);border-radius:11px;overflow:hidden;}
.wai{height:130px;overflow:hidden;}.wai img,.wai iframe{width:100%;height:100%;object-fit:cover;object-position:top;display:block;border:none;}
.wab{padding:10px 12px;}.wat{font-family:var(--h);font-size:12.5px;font-weight:600;color:var(--ink);margin-bottom:3px;}.wad{font-size:11px;color:var(--ink-mu);line-height:1.55;font-weight:300;}.wal{font-size:11px;color:var(--plum);font-family:var(--l);text-decoration:none;display:flex;align-items:center;gap:4px;margin-top:5px;}
.iw{background:var(--paper);border:1px solid var(--rule);border-radius:18px;overflow:hidden;}
.iwhd{padding:32px 40px 24px;display:flex;justify-content:space-between;align-items:flex-start;gap:32px;}
.iwti{font-family:var(--h);font-size:24px;font-weight:600;color:var(--ink);line-height:1.2;letter-spacing:-.3px;margin-bottom:10px;}.iwti em{font-style:italic;color:var(--forest);font-weight:500;}
.iwde{font-size:13.5px;color:var(--ink-mid);line-height:1.75;font-weight:300;max-width:460px;}
.iwst{display:flex;gap:22px;flex-wrap:wrap;margin-top:14px;}
.iwsn{font-family:var(--h);font-size:19px;font-weight:600;color:var(--forest);}.iwsl{font-size:10px;color:var(--ink-mu);font-family:var(--l);text-transform:uppercase;letter-spacing:.3px;}
.iweb{font-family:var(--l);font-size:11px;color:var(--plum);cursor:pointer;display:flex;align-items:center;gap:5px;margin-top:12px;border:none;background:none;text-transform:uppercase;letter-spacing:.4px;font-weight:600;}
.iwex{padding:0 40px 32px;border-top:1px solid var(--rule);}
.iwli{list-style:none;padding:0;margin:0 0 14px;}.iwli li{font-size:13px;color:var(--ink-mid);padding-left:15px;margin-bottom:7px;position:relative;line-height:1.65;font-weight:300;}.iwli li::before{content:'→';position:absolute;left:0;color:var(--forest);font-size:11px;top:1px;}
.stb{background:rgba(184,134,46,.05);border:1px solid rgba(184,134,46,.16);border-radius:11px;padding:15px 19px;}.stbl{font-family:var(--l);font-size:10px;letter-spacing:1.5px;color:var(--gold);margin-bottom:6px;text-transform:uppercase;font-weight:600;}
footer{background:var(--ink);color:var(--iv);padding:40px 64px;display:flex;justify-content:space-between;align-items:center;}
.ftn{font-family:var(--h);font-size:24px;font-weight:600;color:white;margin-bottom:3px;}.fts{font-size:13px;color:rgba(250,247,241,.55);font-weight:300;}
.ftl{display:flex;gap:16px;align-items:center;}.ftl-row{display:flex;gap:16px;align-items:center;}.fta{font-size:12.5px;color:rgba(250,247,241,.7);text-decoration:none;transition:color .2s;display:flex;align-items:center;gap:6px;cursor:pointer;}.fta:hover{color:var(--coral);}
@media(max-width:1024px){
  .hero,.abg{grid-template-columns:1fr;padding:92px 32px 48px;gap:36px;}
  nav{padding:14px 28px;}.csg,.ag{grid-template-columns:1fr;}.feat{grid-column:1;aspect-ratio:4/5;}
  .mg,.wca{grid-template-columns:1fr 1fr;}.kcb{grid-template-columns:1fr;}
  .ks{border-right:none;border-bottom:1px solid var(--rule);}.ks:last-child{border-bottom:none;}
  footer{flex-direction:column;gap:18px;text-align:center;}
  .hgrv{max-height:none!important;opacity:1!important;margin-top:12px!important;}
}
@media(max-width:640px){nav{padding:12px 18px;}.hero{padding:72px 18px 40px;}.mg,.wca{grid-template-columns:1fr;}.mob{padding:24px 20px 32px;}.moc{right:18px;}}
@media(min-width:1025px){
  .more-card-desc{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
  .hgc:hover .more-card-desc{-webkit-line-clamp:unset;display:block;}
}
.nav-mobile-controls{display:none;}
.nlinks-mobile{display:none;}
@media(max-width:768px){
  .nlinks-desktop{display:none;}
  .nav-mobile-controls{display:flex;align-items:center;gap:10px;}
  .nav-hamburger{display:flex;align-items:center;justify-content:center;background:none;border:none;color:var(--ink);cursor:pointer;padding:6px;}
  .nlinks-mobile{display:flex;flex-direction:column;align-items:flex-start;gap:0;position:fixed;top:60px;left:0;right:0;background:var(--iv);max-height:0;overflow:hidden;transition:max-height .3s ease;border-bottom:1px solid var(--rule);z-index:99;padding:0 20px;}
  .nlinks-mobile.open{max-height:300px;padding-top:12px;padding-bottom:4px;}
  .nlinks-mobile .na{width:100%;padding:12px 0;border-bottom:1px solid var(--rule);}
  .nlinks-mobile .na:last-child{border-bottom:none;}
}
/* ─── Real responsive layout ──────────────────────────────── */
@media(max-width:1024px){
  nav{padding:14px 24px;}
  .nlinks-desktop{gap:20px;}
  .blob1,.blob2,.blob3{filter:blur(48px);}
  .mg{overflow-x:auto;-webkit-overflow-scrolling:touch;}
  .bento-scroll-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;justify-content:flex-start!important;}
  .modal-head-row{flex-direction:column!important;align-items:flex-start!important;gap:14px!important;}
  .modal-head-tools{text-align:left!important;}
  .lms-ss-row{flex-wrap:wrap!important;}
  .lms-ss-row>div{flex:1 1 45%!important;min-width:140px;}
  .b2b-ss-row{flex-wrap:wrap!important;}
  .b2b-ss-row>div{flex:1 1 45%!important;min-width:140px;}
  .about-grid{grid-template-columns:1fr!important;}
  .kitchen-grid{grid-template-columns:1fr!important;}
}
@media(max-width:640px){
  .hero{padding:88px 20px 40px;}
  .pw-card .hgsc{background:linear-gradient(to top,var(--sc,.9)0%,var(--sm,.55)55%,rgba(20,15,12,.15)80%,transparent 92%)!important;}
  .hg-card-an{aspect-ratio:unset!important;min-height:320px!important;}
  .hg-card-an .hgsc{background:linear-gradient(to top,var(--sc,.9)0%,var(--sm,.55)55%,rgba(20,15,12,.15)80%,transparent 92%)!important;}
  .hh{font-size:clamp(30px,8vw,40px);}
  .hs{font-size:14px;}
  .hm{grid-template-columns:1fr 1fr;gap:8px;}
  .hmt{padding:12px 14px;}
  .hmn{font-size:24px;}
  .st{font-size:clamp(24px,6vw,30px);}
  .lms-ss-row>div,.b2b-ss-row>div{flex:1 1 100%!important;}
  .moti{font-size:24px;}
  .page-section{padding:40px 16px!important;}  /*For Excessive side and vertical padding on main sections — mobile override*/
  .more-grid-inner{grid-template-columns:240px 240px 240px 280px!important;}
  .wed-header-flex{flex-wrap:wrap!important;}
  .wed-metric-card{width:100%!important;min-width:0!important;}
  .wed-figma-tags{gap:4px;}
  .wed-figma-tag{font-size:8.5px!important;padding:2px 7px!important;}
  .about-diagonal-bg{display:none!important;}
  .about-quote-block{background:var(--plum)!important;padding:56px 28px!important;text-align:center!important;}
  .about-copy-block{background:var(--iv)!important;padding:40px 28px 56px!important;}
  .ftl{flex-direction:column;align-items:center;gap:10px;}
  .ftl-row{gap:16px;flex-wrap:wrap;justify-content:center;}
  .ftl-row:first-child{flex-wrap:nowrap;gap:10px;}
  .ftl-row:first-child .fta{font-size:11px;gap:4px;}
  .ftl-row:first-child .fta svg{width:11px;height:11px;}
  .fta{white-space:nowrap;}
}
`}</style>;

// ─── NAV + HERO ───────────────────────────────────────────────────────────────
function Toast({msg}){if(!msg)return null;return <div className="toast">{msg}</div>;}
function Nav(){
  const[sc,setSc]=useState(false);
  const[menuOpen,setMenuOpen]=useState(false);
  useEffect(()=>{const f=()=>setSc(window.scrollY>40);window.addEventListener("scroll",f);return()=>window.removeEventListener("scroll",f);},[]);
  useEffect(()=>{
    if(!menuOpen)return;
    const onScroll=()=>setMenuOpen(false);
    window.addEventListener("scroll",onScroll,{passive:true});
    return()=>window.removeEventListener("scroll",onScroll);
  },[menuOpen]);  
  const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:"smooth"});setMenuOpen(false);};
  const resumeUrl="https://drive.google.com/file/d/1gfF4LHM6LbfBHyPb2QUVbxKDF5Giq99R/view?usp=sharing";
  const[navHidden,setNavHidden]=useState(false);
  const lastY=useRef(0);
  useEffect(()=>{
    const onScroll=()=>{
      const y=window.scrollY;
      if(y>lastY.current&&y>80)setNavHidden(true);
      else setNavHidden(false);
      lastY.current=y;
    };
    window.addEventListener("scroll",onScroll,{passive:true});
    return()=>window.removeEventListener("scroll",onScroll);
  },[]);  
  return(<>
    <nav className={`${sc?"sc":""} ${navHidden?"nav-hidden":""}`}>
      <div className="nl">Vaani <span>Gupta</span></div>
      <div className="nlinks-desktop">
        <span className="na" onClick={()=>go("work")}>Work</span>
        <span className="na" onClick={()=>go("thinking")}>PM Thinking</span>
        <span className="na" onClick={()=>go("about")}>About</span>
        <a className="nc" href={resumeUrl} target="_blank" rel="noreferrer">View Résumé</a>
      </div>
      <div className="nav-mobile-controls">
        <a className="nc" href={resumeUrl} target="_blank" rel="noreferrer">Résumé</a>
        <button className="nav-hamburger" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
      <div className={`nlinks-mobile${menuOpen?" open":""}`}>
        <span className="na" onClick={()=>go("work")}>Work</span>
        <span className="na" onClick={()=>go("thinking")}>PM Thinking</span>
        <span className="na" onClick={()=>go("about")}>About</span>
      </div>
    </nav>
    {menuOpen&&<div onClick={()=>setMenuOpen(false)} style={{position:"fixed",inset:0,zIndex:97}}/>}
    </>
  );
}
function Hero(){
  return(
    <div className="hero" id="hero-section">
      <div className="hero-mesh"/>
      <ParallaxLayer speed={0.38} style={{position:"absolute",top:0,right:0,zIndex:0,pointerEvents:"none"}}><div className="blob blob1"/></ParallaxLayer>
      <ParallaxLayer speed={-0.22} style={{position:"absolute",bottom:0,left:0,zIndex:0,pointerEvents:"none"}}><div className="blob blob2"/></ParallaxLayer>
      <ParallaxLayer speed={0.18} style={{position:"absolute",top:"35%",left:"38%",zIndex:0,pointerEvents:"none"}}><div className="blob blob3"/></ParallaxLayer>
      <ParallaxLayer speed={0.04} style={{position:"relative",zIndex:3}}>
        <div style={{animation:"fadeUp .6s ease .04s both"}}><div className="hey">Product Manager</div></div>
        <h1 className="hh" style={{animation:"fadeUp .6s ease .1s both"}}>Brewing product systems, from the first user interview to <em>the last edge case</em></h1>
        <p className="hs" style={{animation:"fadeUp .6s ease .16s both"}}>15+ products and features shipped across consumer apps, internal CRMs, operations tooling and analytics platforms in PropTech and community tech, carried from discovery and prototypes through engineering sprints to the UAT that catches what users would have hit first.</p>
        <div className="hm" style={{animation:"fadeUp .6s ease .2s both"}}>
          {[["15+","Products & Features Shipped"],["5K+","Users on the Consumer App"],["~100%","Internal Adoption"],["~97%","On-time B2B Payments, up from 75%"]].map(([n,l])=>(
            <div className="hmt" key={n}><div className="hmn">{n}</div><div className="hml">{l}</div></div>
          ))}
        </div>
      </ParallaxLayer>
      <ParallaxLayer speed={0.02} style={{position:"relative",zIndex:3}}>
        <div className="ph" style={{animation:"fadeUp .6s ease .14s both"}}>
          <div className="ph-fr">
            <div className="ph-bl"/>
            <div className="ph-in"><img src={SS.vaani} alt="Vaani Gupta" fetchPriority="high"/></div>
            <div className="ph-q"><p>"I research before I decide, prototype before I build, iterate continuously and lead teams through every build with the same clarity I'd want as a user."</p><span>— Vaani Gupta</span></div>
            <a href="https://linkedin.com/in/vaani-gupta" target="_blank" rel="noreferrer" className="li-b"><svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg></a>
          </div>
        </div>
      </ParallaxLayer>
    </div>
  );
}

// ─── EMBED HELPERS ────────────────────────────────────────────────────────────
function LinkCTA({label,url,tool,prd}){return <a href={url} target="_blank" rel="noreferrer" className="moln" data-prd-name={prd}>{tool&&<LogoSVG tool={tool} size={20}/>}{label}</a>;}
function NotionEmbed({url,title,embedUrl=null,height=460}){
  const[loaded,setLoaded]=useState(false);
  if(!embedUrl){
    return(
      <a href={url} target="_blank" rel="noreferrer" className="emw" style={{display:"flex",gap:14,alignItems:"flex-start",padding:"20px 22px",textDecoration:"none"}}>
        <LogoSVG tool="Notion" size={36}/>
        <div>
          <div style={{fontFamily:"var(--h)",fontSize:14.5,fontWeight:600,color:"var(--ink)",marginBottom:4}}>{title}</div>
          <span style={{fontSize:12,color:"var(--plum)",fontFamily:"var(--l)",fontWeight:600}}>Open full document in Notion ↗︎</span>
        </div>
      </a>
    );
  }
  return(
    <div className="emw" style={{height:height+48,position:"relative"}}>
      {!loaded&&(
        <div style={{position:"absolute",inset:0,zIndex:1,background:"var(--cream)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
          <div style={{width:24,height:24,border:"3px solid var(--rule)",borderTopColor:"var(--plum)",borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
          <span style={{fontSize:11,color:"var(--ink-mu)",fontFamily:"var(--l)"}}>Loading document…</span>
        </div>
      )}
      <div className="eml"><LogoSVG tool="Notion" size={16}/>{title}</div>
      <a href={url} target="_blank" rel="noreferrer" className="emo">Open ↗︎</a>
      <LazyIframe src={embedUrl} className="emf" style={{height}} title={title} loading="lazy" onLoad={()=>setLoaded(true)}/>
    </div>
  );
}
function SheetEmbed({url,label="Sheet",height=280}){
  const eu=url.replace(/\/edit.*$/,"/preview")+(url.includes("gid=")?"?"+url.split("?")[1]:"");
  return(<div className="emw"><div className="eml"><LogoSVG tool="GoogleSheets" size={16}/>{label}</div><a href={url} target="_blank" rel="noreferrer" className="emo">Open ↗︎</a><LazyIframe src={eu} className="emf" style={{height}} title={label} loading="lazy"/></div>);
}
function SlidesEmbed({url,label="Deck",height=280}){
  return(<div className="emw"><div className="eml"><LogoSVG tool="GoogleSlides" size={16}/>{label}</div><a href={url} target="_blank" rel="noreferrer" className="emo">Open ↗︎</a><LazyIframe src={url.replace(/\/edit.*$/,"/embed")+"?rm=minimal"} className="emf" style={{height}} title={label} loading="lazy"/></div>);
}
function ProtoEmbed({url,label="Prototype",height=300,tool="v0"}){
  return(<div className="emw"><div className="eml"><LogoSVG tool={tool} size={16}/>{label}</div><a href={url} target="_blank" rel="noreferrer" className="emo">Open ↗︎</a><LazyIframe src={url} className="emf" style={{height}} title={label} loading="lazy"/><div style={{position:"absolute",bottom:10,right:10,background:"rgba(34,29,25,.72)",color:"white",fontSize:10,fontFamily:"var(--l)",padding:"4px 10px",borderRadius:14,pointerEvents:"none",zIndex:3}}>scroll inside ↕</div></div>);
}

// ─── CASE CARDS ───────────────────────────────────────────────────────────────
const SC={
  fieldassist:{"--sc":"rgba(72,52,12,.93)","--sm":"rgba(72,52,12,.5)","--sch":"rgba(72,52,12,.97)","--smh":"rgba(72,52,12,.82)"},
  dashboards:{"--sc":"rgba(75,28,52,.93)","--sm":"rgba(75,28,52,.5)","--sch":"rgba(75,28,52,.97)","--smh":"rgba(75,28,52,.82)"},
  casa:{"--sc":"rgba(20,48,40,.93)","--sm":"rgba(20,48,40,.5)","--sch":"rgba(20,48,40,.97)","--smh":"rgba(20,48,40,.82)"},
  parentapp:{"--sc":"rgba(24,30,52,.93)","--sm":"rgba(24,30,52,.5)","--sch":"rgba(24,30,52,.97)","--smh":"rgba(24,30,52,.82)"},
  lms:{"--sc":"rgba(56,42,12,.93)","--sm":"rgba(56,42,12,.5)","--sch":"rgba(56,42,12,.97)","--smh":"rgba(56,42,12,.82)"},
  b2b:{"--sc":"rgba(70,32,18,.93)","--sm":"rgba(70,32,18,.5)","--sch":"rgba(70,32,18,.97)","--smh":"rgba(70,32,18,.82)"},
};
const CASES=[
  {id:"dashboards",feat:true,pill:<>Live · <strong>9 cities</strong></>,tags:["Decision Intelligence","Strategic Discovery"],title:"Enterprise Analytics Platform",desc:"Built a 9-city analytics platform from scratch for a business that had the data but no way to see it.",tools:["ChatGPT","v0","Claude","Replit"],cta:"Explore the Data Layer",chips:["5 Live Dashboards","6 in Pipeline","C-Suite & City Heads"],imgs:[SS.collDash2,SS.collDash4,SS.unitEco2,SS.unitEco3]},
  {id:"casa",pill:<><strong>~50</strong> screens</>,tags:["Consumer App","CRM","External Client"],title:"CASA Suite",desc:"Complete SaaS product suite for a Boston-based grad membership org — members-only app and full ops CRM, from zero.",tools:["Claude","Replit","Notion"],cta:"Walk Through the Build",chips:["15 app Screens","35 CRM Screens","Bespoke Product Ecosystem"],imgs:[SS.casaFirstScreen,SS.casaOnboard,SS.casaEvents,SS.casaEvDetail,SS.casaPerks,SS.casaBlog]},
  {id:"parentapp",pill:<><strong>5,000+</strong> users</>,tags:["Retention & Trust","0→1"],title:"HooLiv Parent App & Outpass System",desc:"Every outpass now reaches a parent for approval, with dues and notices live in the same app.",tools:["ChatGPT","Genspark","Figma"],cta:"Explore the Experience",hasVideo:true,chips:["Walkthrough Video","Trust Layer Design","Outpass Logic"]},
  {id:"fieldassist",pill:<>Live · <strong>Prototype</strong></>,tags:["AI Assistant","Product Strategy"],title:"Sales Rep Assist",desc:"Tells a field rep how much each kirana should order before the summer rush, in words the shopkeeper trusts.",tools:["Claude","ChatGPT"],cta:"Try the Prototype",chips:["Recalculates Live","7 Safety Checks","8 Shop Personas"],imgs:["/images/fa-landing.jpg","/images/fa-shop.jpg","/images/fa-schemes.jpg","/images/fa-order.jpg","/images/fa-placed.jpg","/images/fa-leaderboard.jpg","/images/fa-marathi.jpg"]},
  {id:"b2b",pill:<><strong>~97%</strong> on time</>,tags:["Revenue Operations","Discovery-Led"],title:"B2B Customer Invoices Module",desc:"Found and standardised a recurring ops process that had never been looked at through a product lens.",tools:["ChatGPT","v0","Bolt"],cta:"Explore the Build",chips:["50 Clients","~10 min Saved / Invoice","DMAIC-Led"],imgs:[SS.b2b1,SS.b2b2]},
];

// Phone-screen dimensions used for portrait cards
const PHONE_W=240;
const PHONE_H=440;
const LAND_W=496;
const LAND_H=230;
const GRID_GAP=20;
// Separate, larger dimensions for the Product Work CaseGrid specifically narrower landscape (closes the col1/col2 gap, stops B2B clipping the viewport edge),
// wider + taller portrait cards (fills the blank space beside LMS), everything scaled up overall per feedback that cards read too small.
const CW_LAND_W=420;
const CW_LAND_H=270;
const CW_PHONE_W=280;
const CW_PHONE_H=500;

function VideoCard({cs,onClick,fillHeight=false}){
  const ref=useInView();
  const vidSrc="/images/Parent App_My HooLiv_Screen_Recording_compressed.mp4";
  return(
    <div ref={ref} className="hgc iv pw-card" style={{...SC[cs.id],width:"100%",height:fillHeight?"100%":PHONE_H,borderRadius:22}} onClick={onClick}>
      <div className="hgbg" style={{background:"#000"}}>
        <LazyVideo poster="/images/parent-pay.jpg"
          autoPlay muted loop playsInline
          onLoadedMetadata={(e) => (e.currentTarget.playbackRate = 1.7)}
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",filter:"blur(23px) brightness(.80)",transform:"scale(1.15)"}}>
          <source src={vidSrc} type="video/mp4"/>
        </LazyVideo>
        <LazyVideo poster="/images/parent-pay.jpg"
          autoPlay muted loop playsInline
          onLoadedMetadata={(e) => (e.currentTarget.playbackRate = 1.7)}
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain"}}>
          <source src={vidSrc} type="video/mp4"/>
        </LazyVideo>
      </div>
      <div className="hgsc"/>
      <div className="hgpl">{cs.pill}</div>
      <div className="hgpv"><svg width="14" height="14" viewBox="0 0 24 24" fill="var(--ink)"><path d="M8 5v14l11-7z"/></svg></div>
      <div className="hghi"><Arrow/></div>
      <div className="hgcon">
        <div className="hgtags">{cs.tags.map(t=><span key={t} className="hgtag">{t}</span>)}</div>
        <div className="hgti" style={{fontSize:18}}>{cs.title}</div>
        <div className="hgrv">
          <p className="hgde" style={{fontSize:11}}>{cs.desc}</p>
          <div className="hgch">{cs.chips.map((c,i)=><span key={i} className="hgcp">{c}</span>)}</div>
          <div className="hgft"><div className="hgct" style={{fontSize:11,padding:"8px 14px"}}>{cs.cta} <Arrow/></div><div className="hgtl">{cs.tools.map(t=><div key={t} className="hgto"><LogoSVG tool={t} size={18}/></div>)}</div></div>
        </div>
      </div>
    </div>
  );
}

function PhoneCard({cs,onClick,fillHeight=false}){
  const ref=useInView();
  return(
    <div ref={ref} className="hgc iv pw-card" style={{...SC[cs.id],width:"100%",height:fillHeight?"100%":PHONE_H,borderRadius:22}} onClick={onClick}>
      <div className="hgbg"><AutoCarousel images={cs.imgs} interval={2400}/></div>
      <div className="hgsc"/>
      <div className="hgpl">{cs.pill}</div>
      <div className="hghi"><Arrow/></div>
      <div className="hgcon">
        <div className="hgtags">{cs.tags.map(t=><span key={t} className="hgtag">{t}</span>)}</div>
        <div className="hgti" style={{fontSize:18}}>{cs.title}</div>
        <div className="hgrv">
          <p className="hgde" style={{fontSize:11}}>{cs.desc}</p>
          <div className="hgch">{cs.chips.map((c,i)=><span key={i} className="hgcp">{c}</span>)}</div>
          <div className="hgft"><div className="hgct" style={{fontSize:11,padding:"8px 14px"}}>{cs.cta} <Arrow/></div><div className="hgtl">{cs.tools.map(t=><div key={t} className="hgto"><LogoSVG tool={t} size={18}/></div>)}</div></div>
        </div>
      </div>
    </div>
  );
}

function LandCard({cs,onClick,showPRD=false,fillHeight=false}){
  const ref=useInView();
  return(
    <div ref={ref} className="hgc iv pw-card" style={{...SC[cs.id],width:"100%",height:fillHeight?"100%":LAND_H,borderRadius:22}} onClick={onClick}>
      <div className="hgbg">
        {showPRD
          ? <LoadingIframe src="https://vaanig-spring-boa-26a.notion.site/ebd//29300c0515c480fba1f9e714d5955d6a" title="B2B PRD" style={{pointerEvents:"none"}}/>
          : <AutoCarousel images={cs.imgs} interval={2600}/>
        }
      </div>
      <div className="hgsc"/>
      <div className="hgpl">{cs.pill}</div>
      <div className="hghi"><Arrow/></div>
      <div className="hgcon">
        <div className="hgtags">{cs.tags.map(t=><span key={t} className="hgtag">{t}</span>)}</div>
        <div className="hgti" style={{fontSize:20}}>{cs.title}</div>
        <div className="hgrv">
          <p className="hgde" style={{fontSize:11.5}}>{cs.desc}</p>
          <div className="hgch">{cs.chips.map((c,i)=><span key={i} className="hgcp">{c}</span>)}</div>
          <div className="hgft">
            <div className="hgct" style={{fontSize:11,padding:"8px 14px"}}>{cs.cta} <Arrow/></div>
            <div className="hgtl">{cs.tools.map(t=><div key={t} className="hgto"><LogoSVG tool={t} size={18}/></div>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseCard({cs,onClick}){
  // Route to the right card shape based on case id
  if(cs.id==="parentapp") return <VideoCard cs={cs} onClick={onClick}/>;
  if(cs.id==="casa"||cs.id==="fieldassist") return <PhoneCard cs={cs} onClick={onClick}/>;
  if(cs.id==="dashboards"||cs.id==="b2b") return <LandCard cs={cs} onClick={onClick} showPRD={cs.id==="b2b"}/>;
  return null;
}

function CaseGrid({cases,onClickCase}){
  const dash=cases.find(c=>c.id==="dashboards");
  const casa=cases.find(c=>c.id==="casa");
  const parent=cases.find(c=>c.id==="parentapp");
  const fa=cases.find(c=>c.id==="fieldassist");
  const b2b=cases.find(c=>c.id==="b2b");
  const G=GRID_GAP;
  const col1X=0;
  const col2X=CW_LAND_W+G;
  const col3X=col2X+CW_PHONE_W+G;
  const dashTop=0;
  const lmsTop=40;
  const parentTop=80;
  const casaTop=dashTop+CW_LAND_H+G;
  const parentBottom=parentTop+CW_PHONE_H;
  const casaRight=col1X+CW_PHONE_W;
  const b2bLeft=casaRight+G;
  const b2bTop=parentBottom+G;
  const lmsH=CW_PHONE_H+CW_LAND_H/2;
  const containerH=Math.max(casaTop+CW_PHONE_H, lmsTop+lmsH, b2bTop+CW_LAND_H);
  const containerW=col3X+CW_PHONE_W;
  return(
    <div style={{position:"relative",width:containerW,height:containerH,maxWidth:"100%",marginLeft:"auto",marginRight:"auto"}}>
      <div style={{position:"absolute",top:dashTop,left:col1X,width:CW_LAND_W,height:CW_LAND_H,overflow:"hidden",borderRadius:16,willChange:"transform"}}>
        <LandCard cs={dash} onClick={()=>onClickCase(dash.id)} fillHeight/>
      </div>
      {/* Shorter col1 slot: Sales Rep Assist (moved up from PM Thinking) */}
      <div style={{position:"absolute",top:casaTop,left:col1X,width:CW_PHONE_W,height:CW_PHONE_H,overflow:"hidden",borderRadius:16,willChange:"transform"}}>
        <PhoneCard cs={fa} onClick={()=>onClickCase(fa.id)} fillHeight/>
      </div>
      <div style={{position:"absolute",top:parentTop,left:col2X,width:CW_PHONE_W,height:CW_PHONE_H,overflow:"hidden",borderRadius:16,willChange:"transform"}}>
        <VideoCard cs={parent} onClick={()=>onClickCase(parent.id)} fillHeight/>
      </div>
      {/* Swapped: this slot (taller, extended, col3) now shows CASA instead of LMS — CASA's long screenshots fit the extra height better */}
      <div style={{position:"absolute",top:lmsTop,left:col3X,width:CW_PHONE_W,height:lmsH,overflow:"hidden",borderRadius:16,willChange:"transform"}}>
        <PhoneCard cs={casa} onClick={()=>onClickCase(casa.id)} fillHeight/>
      </div>
      <div style={{position:"absolute",top:b2bTop,left:b2bLeft,width:CW_LAND_W,height:CW_LAND_H,overflow:"hidden",borderRadius:16,willChange:"transform"}}>
        <LandCard cs={b2b} onClick={()=>onClickCase(b2b.id)} showPRD fillHeight/>
      </div>
    </div>
  );
}

// ─── MORE WORK ─────────────────────────────────────────────────────────────────
const MORE=[
  {title:"Design Direction & Consistency",tags:["Engagement & VAS"],desc:"Led visual redesign direction for the HooLiv consumer app and currently drive design-system consistency — typography, spacing, hierarchy — across the company website revamp, translating brand intent into UI decisions.",imgs:[SS.smartprep,SS.vasList,SS.vasServices],tools:["ChatGPT","Figma"],sc:{"--sc":"rgba(40,30,50,.93)","--sm":"rgba(40,30,50,.5)","--sch":"rgba(40,30,50,.97)","--smh":"rgba(40,30,50,.82)"}},
  {title:"Readers' Hub · upGrad GenAI · Exam Prep",tags:["Engagement & VAS"],desc:"End-to-end ownership across three VAS integrations: partner discovery, negotiation, onboarding, product scope and GTM rollout. ~20% lift in service adoption.",imgs:[SS.bookR,SS.readersHub,SS.upgradCard,SS.acadza],tools:["ChatGPT","Figma"],sc:{"--sc":"rgba(20,48,40,.93)","--sm":"rgba(20,48,40,.5)","--sch":"rgba(20,48,40,.97)","--smh":"rgba(20,48,40,.82)"}},
  {title:"Room Allotment Engine",tags:["Allocation Systems"],desc:"Policy-driven allocation replacing manual room assignment — affinity-based auto-allocation using student demographic and interest data, through a unified Occupancy Heat Map interface. PRD and prototype complete.",imgs:[SS.roomAlloc],tools:["ChatGPT","Figma","v0"],prdUrl:"https://vaanig-spring-boa-26a.notion.site/2d900c0515c4801a89bfc34709afbe58",prdEmbedUrl:"https://vaanig-spring-boa-26a.notion.site/ebd//2d900c0515c4801a89bfc34709afbe58",sc:{"--sc":"rgba(56,42,12,.93)","--sm":"rgba(56,42,12,.5)","--sch":"rgba(56,42,12,.97)","--smh":"rgba(56,42,12,.82)"}},
];

function MoreCard({card,fillHeight=false}){
  const ref=useInView();
  const[hov,setHov]=useState(false);
  const isRoom=!!card.prdUrl;
  const isPhone=!isRoom;
  return(
    <div ref={ref} className="hgc iv" style={{...card.sc,width:"100%",height:"100%",aspectRatio:"unset",borderRadius:18,cursor:"default"}}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div className="hgbg" style={{background:"#1a1410"}}>
        {isRoom?(
          <LazyIframe src={card.prdEmbedUrl} style={{width:"100%",height:"100%",border:"none",pointerEvents:"none"}} loading="lazy" title="Room Allotment PRD"/>
        ):(
          <AutoCarousel images={card.imgs} interval={2800}/>
        )}
      </div>
      <div className="hgsc"/>
      {isRoom&&(
        <a
          href={card.prdUrl}
          target="_blank" rel="noreferrer"
          data-prd-name="Room_Allotment_Engine"
          onClick={e=>e.stopPropagation()}
          style={{position:"absolute",top:14,right:14,zIndex:4,display:"flex",alignItems:"center",gap:5,background:"white",border:"none",color:"var(--ink)",padding:"5px 14px",borderRadius:20,fontSize:10.5,fontFamily:"var(--l)",fontWeight:700,letterSpacing:.4,textDecoration:"none",textTransform:"uppercase",boxShadow:"0 2px 12px rgba(0,0,0,.35)"}}>
          Open PRD
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      )}
      <div className="hgcon">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div className="hgtags">{card.tags.map(t=><span key={t} className="hgtag">{t}</span>)}</div>
          {!isRoom&&<div style={{display:"flex",gap:5}}>{card.tools.map(t=><div key={t} className="hgto" style={{width:22,height:22}}><LogoSVG tool={t} size={18}/></div>)}</div>}
        </div>
        <div className="hgti" style={{fontSize:isPhone?18:20}}>{card.title}</div>
        <div className="hgrv" style={{maxHeight:"none",opacity:1,marginTop:10,paddingBottom:4}}>
          <p className="hgde more-card-desc" style={{fontSize:11.5,marginBottom:0,transition:"all .3s"}}>{card.desc}</p>
          {isRoom&&<div className="hgtl">{card.tools.map(t=><div key={t} className="hgto"><LogoSVG tool={t} size={18}/></div>)}</div>}
        </div>
      </div>
    </div>
  );
}

const MORE_LMS_CSS=`.more-lms .hgc:hover .hgpl{opacity:0;}.more-lms .hgpl{transition:opacity .25s;}
.more-lms .hgti{font-size:17px!important;}.more-lms .hgde{font-size:10.5px!important;margin-bottom:9px;}
.more-lms .hgch{gap:5px;margin-bottom:10px;}.more-lms .hgcp{font-size:9.5px;padding:3px 9px;}
.more-lms .hgcon{padding:20px 18px;}.more-lms .hgft{gap:6px;}.more-lms .hgct{white-space:nowrap;font-size:10px!important;padding:7px 10px!important;gap:4px;}.more-lms .hgtl{gap:4px;}.more-lms .hgto{width:20px;height:20px;}`;
const LMS_CASE={id:"lms",pill:<><strong>~100%</strong> adoption</>,tags:["Org Operations","0→1"],title:"Leave Management System",desc:"Replaced a fully manual leave process with a full-stack LMS, and held the quality line to ship it right.",tools:["ChatGPT","v0","Replit"],cta:"See the Quality Bar",chips:["Mobile + Web","283 Employees · 9 Cities","~250 Requests / Month"],imgs:[SS.lmsDash,SS.lmsHistory,SS.lmsManage,SS.lmsRecord]};

function MoreGrid({onOpenCase}){
  const phone=MORE.filter(c=>!c.prdUrl);
  const room=MORE.find(c=>c.prdUrl);
  const MORE_H=420;
  return(
    <div className="more-grid-inner" style={{
      display:"grid",
      gridTemplateColumns:`${PHONE_W}px ${PHONE_W}px ${PHONE_W}px minmax(0,1fr)`,
      gridTemplateRows:`${MORE_H}px`,
      gap:GRID_GAP,width:"100%",
    }}>
      {phone.map((card,i)=><MoreCard key={i} card={card} fillHeight/>)}
      <style>{MORE_LMS_CSS}</style>
      <div className="more-lms" style={{height:"100%",overflow:"hidden",borderRadius:18}}><PhoneCard cs={LMS_CASE} onClick={()=>onOpenCase&&onOpenCase("lms")} fillHeight/></div>
      <MoreCard card={room} fillHeight/>
    </div>
  );
}

// ─── WEDDING + KITCHEN ────────────────────────────────────────────────────────
function WeddingCard(){
  const ref=useInView();
  const[rot,setRot]=useState(-20);
  const[hovering,setHovering]=useState(false);
  const[dragging,setDragging]=useState(false);
  const[startX,setStartX]=useState(0);
  const[startRot,setStartRot]=useState(0);
  const rafRef=useRef(null);
  const hoverRef=useRef(false);
  useEffect(()=>{
    const tick=()=>{
      if(!hoverRef.current){
        setRot(r=>r-0.25);
      }
      rafRef.current=requestAnimationFrame(tick);
    };
    rafRef.current=requestAnimationFrame(tick);
    return()=>{if(rafRef.current)cancelAnimationFrame(rafRef.current);};
  },[]);
  const setHover=v=>{hoverRef.current=v;setHovering(v);};
  const onMouseDown=e=>{setDragging(true);hoverRef.current=true;setStartX(e.clientX);setStartRot(rot);};
  const onMouseMove=e=>{if(!dragging)return;setRot(startRot+(e.clientX-startX)*0.3);};
  const onMouseUp=()=>{setDragging(false);hoverRef.current=hovering;};
  const onTouchStart=e=>{hoverRef.current=true;setDragging(true);setStartX(e.touches[0].clientX);setStartRot(rot);};
  const onTouchMove=e=>{if(!dragging)return;setRot(startRot+(e.touches[0].clientX-startX)*0.3);};
  const onTouchEnd=()=>{hoverRef.current=false;setDragging(false);};
  const[cardW,setCardW]=useState(440);
  useEffect(()=>{
    const calc=()=>setCardW(Math.max(260,Math.min(440,window.innerWidth-72)));
    calc();
    window.addEventListener("resize",calc);
    return()=>window.removeEventListener("resize",calc);
  },[]);
  const FACE_COUNT=3;
  const CARD_W=cardW;
  const CARD_H=cardW<440?Math.max(330,Math.round(CARD_W*290/440)):290;
  const radius=Math.round(CARD_W/(2*Math.tan(Math.PI/FACE_COUNT))); // Increase radius so faces don't overlap/pierce each other
  
  const cards=[
    {
      id:"personas",label:"User Personas",accent:"#9B2D5E",
      bg:"linear-gradient(135deg,#2D0A1E,#5C1A38)",
      body:(
        <div style={{padding:"14px 18px 16px",height:"100%",display:"flex",flexDirection:"column"}}>
          <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:2,textTransform:"uppercase",color:"rgba(255,255,255,.4)",marginBottom:10}}>3 archetypes · Figma</div>
          <div style={{flex:1,borderRadius:8,overflow:"hidden",border:"1px solid rgba(255,255,255,.1)",marginBottom:10}}>
            <LazyIframe src="https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/zCKKC9UBHqBvPcY0qPW2Kz/Wedding-Planning-%E2%80%94-User-Personas?node-id=1-219"
              style={{width:"100%",height:"100%",border:"none",display:"block"}} loading="lazy" title="User Personas"/>
          </div>
          <div className="wed-figma-tags" style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
            {["Detail-Obsessed Planner","Budget-First Pragmatist","Aesthetics-Led Dreamer"].map((a,i)=>(
              <span key={i} className="wed-figma-tag" style={{background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.15)",color:"rgba(255,255,255,.75)",padding:"3px 10px",borderRadius:12,fontSize:10,fontFamily:"var(--l)"}}>{a}</span>
            ))}
          </div>
          <a href="https://www.figma.com/design/zCKKC9UBHqBvPcY0qPW2Kz/Wedding-Planning-%E2%80%94-User-Personas?node-id=1-219"
            target="_blank" rel="noreferrer"
            style={{display:"inline-flex",alignItems:"center",gap:5,color:"rgba(255,255,255,.55)",fontSize:10.5,fontFamily:"var(--l)",textDecoration:"none"}}>
            <LogoSVG tool="Figma" size={14}/>Open in Figma →
          </a>
        </div>
      )
    },
    {
      id:"companalysis",label:"Competitor Analysis",accent:"#2A5C4A",
      bg:"linear-gradient(135deg,#0A1F18,#143828)",
      body:(
        <div style={{padding:"14px 18px 16px",height:"100%",display:"flex",flexDirection:"column"}}>
          <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:2,textTransform:"uppercase",color:"rgba(255,255,255,.4)",marginBottom:10}}>Benchmarked across market position, features, UX, USP, and social proof</div>
          <div style={{flex:1,borderRadius:8,overflow:"auto",border:"1px solid rgba(255,255,255,.1)",marginBottom:10,scrollbarWidth:"thin",scrollbarColor:"rgba(255,255,255,.25) transparent"}}>
            <div style={{position:"relative"}}>
              <img loading="lazy" decoding="async" src={SS.compGridWedding} alt="Competitor Analysis Grid"
                style={{width:"135%",height:"auto",display:"block",cursor:"zoom-in"}}
                onClick={e=>{e.stopPropagation();window.open(SS.compGridWedding,"_blank");}}/>
              <a href={SS.compGridWedding} target="_blank" rel="noreferrer"
                onClick={e=>e.stopPropagation()}
                style={{position:"absolute",top:6,right:6,width:24,height:24,borderRadius:6,background:"rgba(255,255,255,.9)",display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none",boxShadow:"0 2px 8px rgba(0,0,0,.25)"}}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>
          <div style={{background:"rgba(255,255,255,.09)",border:"1px solid rgba(255,255,255,.18)",borderRadius:8,padding:"8px 12px",display:"flex",gap:8,alignItems:"flex-start"}}>
            <span style={{fontFamily:"var(--l)",fontSize:9.5,letterSpacing:1,textTransform:"uppercase",color:"white",fontWeight:700,flexShrink:0,marginTop:1}}>Gap</span>
            <span style={{fontSize:11.5,color:"rgba(255,255,255,.85)",fontFamily:"var(--h)"}}>End-to-end workflow integration — no player connects discovery, budgeting, and planning in one place.</span>
          </div>
        </div>
      )
    },
    {
      id:"scope",label:"Product Scope",accent:"#8C6A1E",
      bg:"linear-gradient(135deg,#1F1506,#3A2808)",
      body:(
        <div style={{padding:"14px 18px 16px",height:"100%",display:"flex",flexDirection:"column"}}>
          <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:2,textTransform:"uppercase",color:"rgba(255,255,255,.4)",marginBottom:12}}>6 core features · Discovery complete</div>
          <div style={{flex:1,display:"flex",flexDirection:"column",gap:9,justifyContent:"center"}}>
            {["Vendor Discovery with Filter & Sort",
              "Affinity-based Matchmaking Algorithm",
              "Budget Tracker",
              "Milestone-driven Timeline & Checklist",
              "Vendor Package Builder",
              "Inspiration Layer with Curated Moodboards"
            ].map((f,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.18)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontFamily:"var(--l)",fontSize:9,color:"rgba(255,255,255,.5)"}}>{"0"+(i+1)}</div>
                <div style={{fontSize:12.5,color:"rgba(255,255,255,.82)",fontWeight:300}}>{f}</div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];
  
  return(
    <div ref={ref} className="wc iv" style={{overflow:"visible"}}>
      <div className="wed-header-flex" style={{background:"linear-gradient(135deg,#1A0B14,#2D1022)",borderRadius:"18px 18px 0 0",padding:"24px 32px 20px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20}}>
        <div>
          <div style={{marginBottom:8}}>
            <span style={{fontFamily:"var(--l)",fontSize:9.5,letterSpacing:1,textTransform:"uppercase",fontWeight:600,padding:"4px 11px",borderRadius:20,marginRight:6,background:"rgba(155,45,94,.2)",color:"#D97FA0",border:"1px solid rgba(155,45,94,.35)",whiteSpace:"nowrap"}}>Personal Product Work</span>
            <span style={{fontFamily:"var(--l)",fontSize:9.5,letterSpacing:1,textTransform:"uppercase",fontWeight:600,padding:"4px 11px",borderRadius:20,background:"rgba(196,90,50,.15)",color:"#E8956A",border:"1px solid rgba(196,90,50,.3)",whiteSpace:"nowrap"}}>Research Stage</span>
          </div>
          <div style={{fontFamily:"var(--h)",fontSize:22,fontWeight:600,color:"white",letterSpacing:-.3,marginBottom:4}}>Wedding Planning Platform</div>
          <p style={{fontSize:13,color:"rgba(255,255,255,.55)",fontWeight:300,maxWidth:480,lineHeight:1.65}}>Addressing vendor-discovery fragmentation for engaged couples — building a matchmaking-algorithm-driven platform.</p>
        </div>
        <div className="wed-metric-card" style={{background:"rgba(155,45,94,.2)",border:"1px solid rgba(155,45,94,.4)",borderRadius:14,padding:"14px 20px",textAlign:"center",flexShrink:0,minWidth:180}}>
          <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:2,textTransform:"uppercase",color:"rgba(155,45,94,.8)",marginBottom:6,fontWeight:600}}>Primary Metric</div>
          <div style={{fontFamily:"var(--h)",fontSize:14,fontWeight:600,color:"white",lineHeight:1.35}}>Shortlist-to-booking<br/>conversion rate</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,.4)",marginTop:5,fontWeight:300}}>Discovery experience signal</div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:28,padding:"24px 32px 28px",alignItems:"center"}}
        className="wed-body-grid">
        <style>{`
          @media(max-width:900px){
            .wed-body-grid{grid-template-columns:1fr!important;}
            .wed-carousel-col{width:100%!important;max-width:100%!important;}
            .wed-carousel-inner{width:100%!important;}
          }
        `}</style>
        <div>
          <div style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--plum)",fontWeight:600,marginBottom:10}}>The Problem</div>
          <p style={{fontSize:13.5,color:"var(--ink-mid)",lineHeight:1.8,fontWeight:300,marginBottom:10}}>Couples planning weddings navigate a deeply fragmented experience — vendor discovery scattered across Instagram, WeddingWire, and word of mouth; budgets in Google Sheets; timelines across WhatsApp groups.</p>
          <p style={{fontSize:13.5,color:"var(--ink)",lineHeight:1.8,fontWeight:500,marginBottom:22,fontStyle:"italic",fontFamily:"var(--h)"}}>I found it frustrating enough to want to fix it myself.</p>
          <div style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--plum)",fontWeight:600,marginBottom:10}}>Research Completed</div>
          <p style={{fontSize:13.5,color:"var(--ink-mid)",lineHeight:1.8,fontWeight:300,marginBottom:14}}>Structured user research across three cohorts —</p>
          <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:14}}>
            {["Actively planning couples","Recently married couples","Professional wedding planners"].map((c,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"var(--plum)",flexShrink:0}}/>
                <span style={{fontSize:13.5,color:"var(--ink)",fontWeight:500}}>{c}</span>
              </div>
            ))}
          </div>
          <p style={{fontSize:13,color:"var(--ink-mid)",lineHeight:1.75,fontWeight:300,marginBottom:18}}>All three surfaced the same core pain: vendor discovery is fragmented, comparison is near-impossible, and the process is overwhelming by design.</p>
          <LogoRow tools={["ChatGPT","Figma"]} size={22}/>
        </div>

        {/*3D carousel */}
        <div style={{width:CARD_W+40,flexShrink:0}} className="wed-carousel-col">
          <div style={{fontFamily:"var(--l)",fontSize:9.5,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:10,textAlign:"center"}}>Drag or hover to explore</div>
          <div
            style={{height:CARD_H+60,perspective:"900px",cursor:dragging?"grabbing":"grab",userSelect:"none"}}
            onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={()=>{onMouseUp();setHover(false);}}
            onMouseEnter={()=>setHover(true)}
            onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
            <div className="wed-carousel-inner" style={{
              width:CARD_W,height:CARD_H,
              position:"relative",transformStyle:"preserve-3d",
              transform:`rotateY(${rot}deg)`,
              margin:"30px auto 0",
            }}>
              {cards.map((card,i)=>{
                const angle=i*(360/FACE_COUNT);
                return(
                  <div key={card.id} style={{
                    position:"absolute",width:CARD_W,height:CARD_H,top:0,left:0,
                    transform:`rotateY(${angle}deg) translateZ(${radius}px)`,
                    background:card.bg,borderRadius:16,overflow:"hidden",
                    border:"1px solid rgba(255,255,255,.12)",
                    boxShadow:"0 12px 40px rgba(0,0,0,0.4)",
                  }}>
                    <div style={{padding:"10px 18px 8px",borderBottom:"1px solid rgba(255,255,255,.08)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div style={{fontFamily:"var(--h)",fontSize:16,fontWeight:600,color:"white"}}>{card.label}</div>
                      <div style={{width:8,height:8,borderRadius:"50%",background:card.accent}}/>
                    </div>
                    <div style={{height:CARD_H-44,overflow:"hidden"}}>{card.body}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function RoomAllocPRDCard(){
  const ref=useInView();
  const room=MORE.find(m=>m.title==="Room Allotment Engine");
  if(!room?.prdUrl)return null;
  return(
    <div ref={ref} className="kc iv" style={{marginTop:18}}>
      <div className="kch"><div className="kct">Room Allotment Engine — Full PRD</div><div className="kcs">Policy-driven allocation · PRD complete · Engineering deprioritised</div></div>
      <div style={{padding:24}}><NotionEmbed url={room.prdUrl} embedUrl={room.prdEmbedUrl} title="Room Allotment Engine — PRD" height={420}/></div>
    </div>
  );
}
function KitchenCard(){
  const ref=useInView();
  return(
    <div ref={ref} className="wc iv">
      <div style={{background:"linear-gradient(135deg,#1A0B14,#2D1022)",borderRadius:"18px 18px 0 0",padding:"24px 32px 20px"}}>
        <div style={{fontFamily:"var(--l)",fontSize:9.5,letterSpacing:1,textTransform:"uppercase",fontWeight:600,padding:"4px 11px",borderRadius:20,display:"inline-block",marginBottom:8,background:"rgba(196,90,50,.15)",color:"#E8956A",border:"1px solid rgba(196,90,50,.3)",whiteSpace:"nowrap"}}>Ops & Data · Excel-based · Internal Tool</div>
        <div style={{fontFamily:"var(--h)",fontSize:22,fontWeight:600,color:"white",letterSpacing:-.3}}>Kitchen Consumption & Expenditure Stats Engine</div>
      </div>
      <div style={{padding:"24px 32px 28px",background:"var(--paper)"}}>
        <div className="kitchen-grid" style={{display:"grid",gridTemplateColumns:"1fr 1.5fr 1fr",gap:14}}>
          <div style={{background:"var(--cream)",border:"1px solid var(--rule)",borderRadius:12,padding:"22px 22px"}}>
            <div style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--ink-mu)",fontWeight:600,marginBottom:12}}>The Problem</div>
            <p style={{fontSize:13,color:"var(--ink-mid)",lineHeight:1.75,fontWeight:300}}>Kitchen operations across 2 city kitchens were recording data but no one was using it. The data quality problem was upstream, not analytical.</p>
          </div>
          <div style={{background:"var(--cream)",border:"1px solid var(--rule)",borderRadius:12,padding:"22px 24px"}}>
            <div style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--ink-mu)",fontWeight:600,marginBottom:12}}>What I Built</div>
            <ul style={{listStyle:"none",padding:0,margin:"0 0 12px"}}>
              {["Material-wise consumption and purchase stats","Purchase vs. consumption variance analysis","Vegetable-wise contribution breakdown","Weekly consumption tracking"].map((item,i)=>(
                <li key={i} style={{fontSize:12.5,color:"var(--ink-mid)",lineHeight:1.6,marginBottom:5,paddingLeft:14,position:"relative",fontWeight:300}}>
                  <span style={{position:"absolute",left:0,color:"var(--plum)",fontSize:15,top:-1}}>·</span>{item}
                </li>
              ))}
            </ul>
            <p style={{fontSize:11.5,color:"var(--ink-mu)",lineHeight:1.6,fontWeight:300}}>Alongside the engine, I surfaced the systemic issues behind the data quality problem — proposing a carryover stock tracking sheet, opening/closing balance framework, meal-wise data capture structure, and unit standardisation guidelines.</p>
          </div>
          <div style={{background:"rgba(155,45,94,.06)",border:"1px solid var(--plum-b)",borderLeft:"3px solid var(--plum)",borderRadius:"0 12px 12px 0",padding:"22px 22px"}}>
            <div style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--plum)",fontWeight:600,marginBottom:12}}>Why It's a PM Artefact</div>
            <p style={{fontSize:13,color:"var(--ink-mid)",lineHeight:1.75,fontWeight:300}}>The product thinking wasn't in the Excel. It was in identifying that the data quality problem upstream was the real root cause, and that solving it required process changes, not just better analysis.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MODALS ───────────────────────────────────────────────────────────────────
function Img({src,alt="",style={}}){return <img loading="lazy" decoding="async" src={src} alt={alt} style={{display:"block",...style}} onError={e=>{e.target.style.opacity=".3";}}/>;}
function MockRow({imgs,h=180}){return <div style={{display:"flex",gap:8,height:h,justifyContent:"center",alignItems:"center",padding:"0 8px"}}>{imgs.map(([src,w],i)=><div key={i} style={{width:w,height:"100%",flexShrink:0,borderRadius:8,overflow:"hidden",border:"1px solid rgba(34,29,25,.1)",boxShadow:"0 4px 14px rgba(34,29,25,.1)"}}><Img src={src} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/></div>)}</div>;}

function LoadingIframe({src,title,style={}}){
  const[loaded,setLoaded]=useState(false);
  return(
    <div style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
      {!loaded&&(
        <div style={{position:"absolute",inset:0,zIndex:2,background:"var(--cream)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
          <div style={{width:24,height:24,border:"3px solid var(--rule)",borderTopColor:"var(--plum)",borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
          <span style={{fontSize:11,color:"var(--ink-mu)",fontFamily:"var(--l)"}}>Loading preview…</span>
        </div>
      )}
      <LazyIframe src={src} style={{width:"100%",height:"100%",border:"none",...style}} title={title} loading="lazy" onLoad={()=>setLoaded(true)}/>
    </div>
  );
}

function CarouselVideo(props){
  const[ref,near]=useNear();
  if(near)return <CarouselVideoInner {...props}/>;
  return <div ref={ref} style={{width:props.cardW||160,height:props.cardH||340,borderRadius:18,border:"2px solid var(--rule)",flexShrink:0,background:"#000"}}/>;
}
function CarouselVideoInner({src,cardW=160,cardH=340}){
  const ref=useRef(null);
  const[hov,setHov]=useState(false);
  const[playing,setPlaying]=useState(true);
  useEffect(()=>{
    if(ref.current){
      ref.current.playbackRate=1.15;
      ref.current.play().catch(()=>{});
    }
  },[]);
  const togglePlay=e=>{
    e.stopPropagation();
    if(ref.current){
      if(ref.current.paused){ref.current.play();setPlaying(true);}
      else{ref.current.pause();setPlaying(false);}
    }
  };
  const goFullscreen=e=>{
    e.stopPropagation();
    if(ref.current){
      if(ref.current.requestFullscreen)ref.current.requestFullscreen();
      else if(ref.current.webkitRequestFullscreen)ref.current.webkitRequestFullscreen();
    }
  };
  return(
    <div
      style={{width:cardW,height:cardH,borderRadius:18,overflow:"hidden",border:"2px solid var(--rule)",flexShrink:0,background:"#000",position:"relative",cursor:"pointer"}}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}>
      <video ref={ref} autoPlay muted loop playsInline
        style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain"}}>
        <source src={src} type="video/mp4"/>
      </video>
      {/* Controls — visible on hover only */}
      {hov&&(
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.25)",display:"flex",alignItems:"flex-end",justifyContent:"space-between",padding:"10px 12px",zIndex:2}}>
          <button onClick={togglePlay} style={{background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
            {playing
              ? <svg width="12" height="12" viewBox="0 0 24 24" fill="#222"><rect x="5" y="4" width="4" height="16"/><rect x="15" y="4" width="4" height="16"/></svg>
              : <svg width="12" height="12" viewBox="0 0 24 24" fill="#222"><path d="M8 5v14l11-7z"/></svg>
            }
          </button>
          <button onClick={goFullscreen} style={{background:"rgba(255,255,255,.9)",border:"none",borderRadius:"50%",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
      
function AutoScrollFrame({src}) {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const dirRef = useRef(1);
  const lastTimeRef = useRef(null);

  const SPEED = 28; // pixels per second

  const startLoop = () => {
    const el = ref.current;
    if (!el) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    el.scrollTop = 0;
    dirRef.current = 1;
    lastTimeRef.current = null;

    const step = (time) => {
      if (!el) return;

      const max = el.scrollHeight - el.clientHeight;

      if (max > 2) {
        if (lastTimeRef.current === null) {
          lastTimeRef.current = time;
        }

        const delta = (time - lastTimeRef.current) / 1000;
        lastTimeRef.current = time;

        el.scrollTop += SPEED * delta * dirRef.current;

        // Reached bottom → reverse
        if (dirRef.current === 1 && el.scrollTop >= max) {
          el.scrollTop = max;
          dirRef.current = -1;
        }

        // Reached top → reverse
        else if (dirRef.current === -1 && el.scrollTop <= 0) {
          el.scrollTop = 0;
          dirRef.current = 1;
        }
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        scrollbarWidth: "none",
        cursor: "pointer"
      }}
      onClick={() => window.open(src, "_blank")}
    >
      <img loading="lazy" decoding="async"
        src={src}
        alt=""
        style={{
          width: "100%",
          height: "auto",
          display: "block"
        }}
        onLoad={startLoop}
      />
    </div>
  );
}

function HorizScrollCarousel({images=[],before=[],after=[],videoSrc=null,cardW=160,cardH=340,landscape=false}){
  const rowRef=useRef(null);
  const hovRef=useRef(false);
  const dirRef=useRef(1);
  const rafRef=useRef(null);
  useEffect(()=>{
    const el=rowRef.current;
    if(!el)return;
    const step=()=>{
      if(el&&!hovRef.current){
        const max=el.scrollWidth-el.clientWidth;
        if(max>0){
          el.scrollLeft+=0.6*dirRef.current;
          if(el.scrollLeft>=max-1)dirRef.current=-1;
          else if(el.scrollLeft<=0)dirRef.current=1;
        }
      }
      rafRef.current=requestAnimationFrame(step);
    };
    rafRef.current=requestAnimationFrame(step);
    return()=>{if(rafRef.current)cancelAnimationFrame(rafRef.current);};
  },[]);
  const preImages=before.length>0?before:images;
  const postImages=after;
  const cardStyle={width:cardW,height:cardH,borderRadius:landscape?10:18,overflow:"hidden",border:"2px solid var(--rule)",flexShrink:0,background:"#fff"};
  return(
    <div ref={rowRef}
      style={{display:"flex",gap:10,marginTop:16,overflowX:"hidden",scrollbarWidth:"none"}}
      onMouseEnter={()=>hovRef.current=true}
      onMouseLeave={()=>hovRef.current=false}>
      {preImages.map((src,i)=>(
        <div key={`pre-${i}`} style={cardStyle}>
          {landscape
            ? <img loading="lazy" decoding="async" src={src} alt="" style={{width:"100%",height:"auto",display:"block",cursor:"pointer"}} onClick={()=>window.open(src,"_blank")}/>
            : <AutoScrollFrame src={src}/>
          }
        </div>
      ))}
      {videoSrc&&<CarouselVideo src={videoSrc} cardW={cardW} cardH={cardH}/>}
      {postImages.map((src,i)=>(
        <div key={`post-${i}`} style={cardStyle}>
          {landscape
            ? <img loading="lazy" decoding="async" src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top",display:"block",cursor:"pointer"}} onClick={()=>window.open(src,"_blank")}/>
            : <AutoScrollFrame src={src}/>
          }
        </div>
      ))}
    </div>
  );
}

const DM_CSS=`
.dm-scope{margin-top:14px;display:flex;flex-direction:column;gap:7px;}
.dm-scope-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.dm-scope-lb{font-family:var(--l);font-size:9px;letter-spacing:1.3px;text-transform:uppercase;color:var(--ink-mu);font-weight:700;margin-right:4px;min-width:62px;}
.dm-live{display:inline-flex;align-items:center;gap:5px;font-family:var(--l);font-size:10px;font-weight:600;color:#fff;background:var(--forest);padding:2px 9px 2px 7px;border-radius:12px;white-space:nowrap;}
.dm-live i{width:5px;height:5px;border-radius:50%;background:#8EE0B4;display:block;}
.dm-pipe{display:inline-flex;align-items:center;font-family:var(--l);font-size:10px;font-weight:500;color:var(--ink-mu);border:1px dashed #BDB3A4;padding:1px 8px;border-radius:12px;white-space:nowrap;}
.dm-more{display:inline-flex;align-items:center;gap:6px;margin-top:4px;background:rgba(155,45,94,.07);border:1px solid rgba(155,45,94,.32);padding:6px 14px 6px 15px;border-radius:20px;cursor:pointer;font-family:var(--l);font-size:11.5px;font-weight:700;letter-spacing:.3px;color:var(--plum);transition:background .2s,color .2s,border-color .2s;}
.dm-more:hover{background:var(--plum);color:#fff;border-color:var(--plum);}
.dm-pill{display:inline-flex;align-items:center;gap:6px;font-family:var(--l);font-size:9.5px;font-weight:600;color:var(--forest);background:#E4EFE8;border:1px solid rgba(42,92,74,.28);padding:3px 10px 3px 8px;border-radius:18px;white-space:nowrap;}
.dm-pill i{width:5px;height:5px;border-radius:50%;background:#2E9E6A;display:block;}
.dm-judg{display:grid;grid-template-columns:2fr 1fr;gap:12px;margin-top:14px;}
.dm-card{padding:14px 18px;background:var(--cream);border:1px solid var(--rule);border-radius:12px;}
.dm-card h4{font-family:var(--h);font-size:14px;color:var(--ink);font-weight:600;margin:0 0 6px;}
.dm-card p{font-size:12.5px;color:var(--ink-mu);line-height:1.65;font-weight:300;margin:0;}
.dm-cuts{margin-top:10px;display:flex;flex-direction:column;gap:6px;}
.dm-cut{display:flex;align-items:baseline;gap:8px;font-size:11.5px;line-height:1.5;color:var(--ink-mid);}
.dm-cut s{color:var(--ink-mu);text-decoration-color:rgba(155,45,94,.55);}
.dm-cut em{font-style:normal;font-family:var(--l);font-size:9px;letter-spacing:1px;text-transform:uppercase;font-weight:700;color:var(--plum);flex-shrink:0;min-width:56px;}
.dm-proxy{margin-top:14px;padding:18px 20px;border-radius:12px;background:var(--paper);border:1px solid var(--plum-b);border-left:3px solid var(--plum);}
.dm-proxy-ey{font-family:var(--l);font-size:9.5px;letter-spacing:1.4px;text-transform:uppercase;color:var(--plum);font-weight:700;margin-bottom:8px;}
.dm-proxy p{font-size:13px;color:var(--ink-mid);line-height:1.75;font-weight:300;margin:0;}
.dm-formula{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:14px 0;padding:12px 16px;background:var(--cream);border-radius:10px;}
.dm-formula-n{font-family:var(--h);font-size:15px;font-weight:600;color:var(--ink);white-space:nowrap;}
.dm-frac{display:inline-flex;flex-direction:column;align-items:center;font-family:var(--l);font-size:11.5px;color:var(--ink-mid);text-align:center;line-height:1.4;}
.dm-frac span:first-child{padding:0 6px 4px;border-bottom:1px solid var(--ink-mid);}
.dm-frac span:last-child{padding-top:4px;}
.dm-imp{display:grid;grid-template-columns:1.1fr .95fr 1.25fr 1.2fr;gap:10px;}
.dm-imp-c{padding:14px 15px;background:var(--cream);border:1px solid var(--rule);border-radius:12px;}
.dm-imp-c.big{background:var(--plum);border-color:var(--plum);}
.dm-imp-c.big .dm-imp-n{font-family:var(--h);font-size:30px;font-weight:600;color:#fff;line-height:1;margin-bottom:6px;}
.dm-imp-c.big p{color:rgba(255,255,255,.82);}
.dm-imp-t{font-family:var(--l);font-size:9.5px;letter-spacing:1.3px;text-transform:uppercase;color:var(--forest);font-weight:700;margin-bottom:6px;}
.dm-imp-c p{font-size:12px;color:var(--ink-mu);line-height:1.6;font-weight:300;margin:0;}
@media(max-width:900px){.dm-imp{grid-template-columns:1fr 1fr;}}
.dm-proxy .dm-more{margin-top:10px;}
@media(max-width:640px){.dm-judg,.dm-imp{grid-template-columns:1fr;}}
`;

const DM_LIVE=["Collections","Occupancy","Unit Economics"];
const DM_PIPE=["Expenses","Property Leads","Tenant Leads","Support Tickets","Services","Revenue"];

const IB_CSS=`
.ib{margin:-4px 0 28px;padding:18px 20px 20px;border-radius:14px;background:linear-gradient(135deg,#2A1420,#3B1A2C);color:#FAF7F1;}
.ib-ey{font-family:var(--l);font-size:9.5px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700;color:#F2B8C0;margin-bottom:12px;}
.ib-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;}
.ib-tile{padding:12px 14px;border-radius:11px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);}
.ib-big{font-family:var(--h);font-size:26px;font-weight:600;line-height:1.05;color:#FFD98E;margin-bottom:5px;}
.ib-sm{font-size:12px;line-height:1.5;color:rgba(250,247,241,.78);font-weight:300;}
.ib-rows{display:flex;flex-direction:column;gap:8px;}
.ib-row{display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;align-items:baseline;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:12.8px;line-height:1.55;color:rgba(250,247,241,.82);font-weight:300;}
.ib-row b{font-family:var(--h);font-size:14.5px;font-weight:600;color:#FFD98E;}
.ib-row em{font-style:normal;color:#F2B8C0;margin:0 4px;}
@media(max-width:640px){.ib-tiles{grid-template-columns:1fr;}.ib-row{grid-template-columns:1fr;gap:3px;}}
`;
function ImpactTiles({label,tiles}){return(<div className="ib"><style>{IB_CSS}</style><div className="ib-ey">{label}</div><div className="ib-tiles">{tiles.map(([b,t])=><div key={b} className="ib-tile"><div className="ib-big">{b}</div><div className="ib-sm">{t}</div></div>)}</div></div>);}
function ImpactRows({label,rows}){return(<div className="ib"><style>{IB_CSS}</style><div className="ib-ey">{label}</div><div className="ib-rows">{rows.map(([w,a,b])=><div key={w+a} className="ib-row"><b>{w}</b><span>{a}<em>→</em>{b}</span></div>)}</div></div>);}

function DMMore({children}){
  const[o,setO]=useState(false);
  return(<>{o&&children}<button type="button" className="dm-more" onClick={()=>setO(v=>!v)}>{o?"Show less ↑":"Read more ↓"}</button></>);
}

function DashModal(){return(<>
  <style>{DM_CSS}</style>
  {/* HEADER — Occupancy Heatmap at 67% zoom */}
  <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#0A1A18,#0D2020)"}}>
    <div style={{position:"absolute",inset:0,width:"150%",height:"150%",marginLeft:"-25%",transform:"scale(0.67)",transformOrigin:"top center"}}>
      <LoadingIframe src="https://v0-occupancy-heatmap-dashboard.vercel.app/" title="Occupancy Heatmap Dashboard"/>
    </div>
    <div className="eml" style={{position:"absolute",top:10,left:10,zIndex:3}}><LogoSVG tool="v0" size={16}/>Occupancy Heat Map Dashboard</div>
    <a href="https://v0-occupancy-heatmap-dashboard.vercel.app/" target="_blank" rel="noreferrer" className="emo" style={{position:"absolute",top:10,right:10,zIndex:3}}>Open ↗︎</a>
  </div>
  <div className="mob">
    <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
      <div>
        <div className="moov">Decision Intelligence · Stakeholder-Led Discovery</div>
        <h2 className="moti" style={{marginBottom:5}}>Enterprise Analytics Platform</h2>
        <p className="mosu" style={{marginBottom:0}}>One analytics layer for a 9-city coliving business, owned end to end: discovery, requirements, data logic, product decisions and delivery.</p>
        <div className="dm-scope">
          <div className="dm-scope-row"><span className="dm-scope-lb">Live · 5</span>{DM_LIVE.map(t=><span key={t} className="dm-live"><i/>{t}</span>)}</div>
          <div className="dm-scope-row"><span className="dm-scope-lb">Pipeline</span>{DM_PIPE.map(t=><span key={t} className="dm-pipe">{t}</span>)}</div>
        </div>
      </div>
      <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:6}}>Built with</div>
        <LogoRow tools={["ChatGPT","v0","Claude","Replit","Excel"]} size={24}/>
      </div>
    </div>
    <ImpactRows label="Decisions it drove" rows={[
      ["Sikar","Low rent and low occupancy flagged as a structural issue","business and ops restructured, and within months the properties moved toward the neutral zone"],
      ["Noida","Data showed a couple of properties, with strong B2C demand and an institute partnership already in place, could carry more beds","beds added, lifting revenue"],
      ["Pune","Properties flagged as priced below their potential","pricing reviewed at city level"],
      ["Pune, Jammu","Beds vacant 60+ days flagged","acted on by city teams"],
    ]}/>
    <div className="mose"><h3 className="mosh">The Problem</h3><div className="mot"><p>HooLiv operates across thousands of tenants, B2B partners and multi-layered financial flows spanning 9 cities and 50 properties, but leadership was navigating all of it without a single analytics layer.</p><DMMore><p>The CRM held the data, but the previous collections MIS within it went largely unused. Actionable insights were completely missing. Occupancy was being checked at an individual city or property level, manually. Unit economics had never been pulled together in one place.</p><p>Founders and region and city heads were making pricing, capacity and collections calls without structured evidence. The data existed. Visibility and synthesis didn't. It was an ambiguous, organisation-wide problem, and I took it on independently, with no brief to work from.</p></DMMore></div></div>
    <div className="mose"><h3 className="mosh">My Discovery Process</h3><div className="mot"><p>My first decision was not to build a generic, one-size-fits-all MIS. A founder weighing expansion and a city head chasing vacant beds need different answers from the same data. So I ran discovery across every management layer: the founding team (CEO, CDAIO, CSO, COO), region and city heads, wardens, and the operations and finance teams, starting from the decisions each role needed to make and working back to the data that would support them.</p><DMMore><p>I translated those diverse decision-making needs into a unified analytics product architecture: role-specific dashboards under one analytics layer. For each one, I personally defined every metric, calculation, data source, visualisation, filter and drill-down in dense, structured requirements tables.</p><p>I then led stakeholder review sessions for every dashboard, presenting the full interactive prototype, walking each stakeholder through every chart and filter, fielding queries, capturing feedback, and aligning on what success looked like before engineering wrote a single line of code. These weren't just sign-offs. They were where assumption mismatches surfaced, operational concepts got refined, and the real decision-making logic got embedded into what I was building.</p></DMMore></div></div>
    <div className="mose">
      <div style={{borderRadius:10,overflow:"hidden",height:240}}>
        <HorizScrollCarousel images={[SS.collDash1,SS.collDash3,SS.collDash4,SS.unitEco3,SS.unitEco2,SS.collDash2,SS.unitEco1]} cardH={240} cardW={400} landscape/>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">Questioning Every Metric</h3>
      <div className="mot"><p>I owned the metric taxonomy, calculation logic, data modelling and information architecture, and a requirement was never something to transcribe. For every metric I asked whether it should exist, whether the data could support it, whether the calculation held up, whether the chart said the right thing, and whether anyone would act on it. Metrics earned their place on decision-making value, data reliability and actionability.</p></div>
      <div className="dm-judg">
        <div className="dm-card"><h4>Rationalised the metric set</h4><p>Where two metrics looked related, I tested whether each drove a different decision. Metrics that repeated information or changed no decision were cut. The hardest cuts came early, while the requirements were still taking shape. Lighter refinements carried on late into the build, as in the Occupancy MIS dashboard:</p>
          <div className="dm-cuts">
            <div className="dm-cut"><em>Merged</em><span><s>Occupancy by Property & Category</s> into Tenant Profile Insights</span></div>
            <div className="dm-cut"><em>Removed</em><span><s>Churn vs Occupancy Impact</s>, as churn is tracked on its own in Occupancy Management</span></div>
          </div>
        </div>
        <div className="dm-card"><h4>Translated business concepts into technical specifications</h4><p>I studied actual JSON documents from the database, investigated the underlying fields, and worked with engineering and CRM users to identify which data points could reliably represent each business metric.</p></div>
      </div>
      <div className="dm-proxy">
        <div className="dm-proxy-ey">When the data didn't exist: renewals</div>
        <p>Leadership needed to track tenant renewals. Tracing the metric back, I found the organisation had never collected the data to measure them.</p>
        <DMMore><p style={{marginTop:8}}>Defining a metric and having the data to measure it are two different problems. Rather than ship a number that looked right and wasn't, I studied the actual data, worked it through with engineering and city heads, and designed a proxy the existing data could support:</p>
        <div className="dm-formula"><span className="dm-formula-n">Retained Occupancy %</span><span style={{color:"var(--ink-mu)"}}>=</span><span className="dm-frac"><span>Occupied beds this month that were also occupied last month</span><span>Occupied beds last month</span></span></div>
        <p>It now stands in for renewals, giving leadership a retention signal the business could not measure before.</p></DMMore>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">What I Built</h3>
      {[{name:"Collections Dashboard",tag:"Live",desc:"Real-time dues overview: total outstanding, invoiced, collected vs pending, commitment schedules, city-wise breakdown, status distribution, B2B dues by client.",proto:"https://v0-ticket-management-dashboard-seven.vercel.app/",sheet:"https://docs.google.com/spreadsheets/d/1f-xiqVAy6od058FkY0Cfn5u24ev5FsYLHhaW48dWifo/edit"},
        {name:"Occupancy MIS Dashboard",tag:"Live",desc:"Designed for strategic review and planning: tenant mix and profile insights, pricing impact, city-level benchmarking and occupancy forecasting. Built for founders and regional leadership.",proto:"https://v0-occupmisdashboard-wireframe.vercel.app/occupancy-mis",sheet:"https://docs.google.com/spreadsheets/d/1f-xiqVAy6od058FkY0Cfn5u24ev5FsYLHhaW48dWifo/edit?gid=1314828671"},
        {name:"Occupancy Heat Map Dashboard",tag:"Live",desc:"Built for city ops heads who need to act, not just review: property and room-level live monitoring, allocation status, mismatch detection, red-flag alerts and bed-type splits.",proto:"https://v0-occupancy-heatmap-dashboard.vercel.app/",sheet:"https://docs.google.com/spreadsheets/d/1f-xiqVAy6od058FkY0Cfn5u24ev5FsYLHhaW48dWifo/edit?gid=1724728013"},
        {name:"Occupancy Management Dashboard",tag:"Live",desc:"Live check-in and checkout tracking, retention and churn signals, and daily accountability metrics for on-ground ops teams.",proto:"https://v0-occupancy-management-dashboard.vercel.app/",sheet:"https://docs.google.com/spreadsheets/d/1f-xiqVAy6od058FkY0Cfn5u24ev5FsYLHhaW48dWifo/edit?gid=1752378348"},
        {name:"Unit Economics Dashboard",tag:<>Built on <img loading="lazy" decoding="async" src="https://replit-brand.replit.app/api/static/replit_brand_kit/logos/replit-primary.svg" alt="Replit" style={{height:11,width:"auto",display:"inline-block",verticalAlign:"middle"}}/></>,desc:"I built this one myself on Replit, as a shippable product rather than a prototype: SQLite-backed, with trend detection, colour-coded financial flags and city-level P&L tracking.",proto:null,sheet:null},
      ].map((b,i)=>(
        <div key={i} style={{marginBottom:12,padding:"14px 18px",background:"var(--cream)",borderRadius:12,border:"1px solid var(--rule)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6,gap:10}}><strong style={{fontFamily:"var(--h)",fontSize:14,color:"var(--ink)"}}>{b.name}</strong><span className="dm-pill"><i/>{b.tag}</span></div>
          <p style={{fontSize:12.5,color:"var(--ink-mu)",lineHeight:1.65,fontWeight:300,marginBottom:b.proto?10:0}}>{b.desc}</p>
          {b.proto&&<div className="molk"><LinkCTA label="Prototype" url={b.proto} tool="v0"/><LinkCTA label="Requirements" url={b.sheet} tool="GoogleSheets"/></div>}
        </div>
      ))}
    </div>
    <div className="mose"><h3 className="mosh">How I Led the Build</h3><div className="mot"><p>Throughout every build, I owned the translation of business requirements into implementation logic, working across data, design and engineering: making real-time product decisions as edge cases emerged, checking whether engineering had interpreted the intended logic correctly, and maintaining the intent of what each chart is actually supposed to tell its reader.</p><DMMore><p>I ran QA, UAT and data validation on every dashboard before it went live, catching data mapping errors, calculation discrepancies, filter logic issues and UI inconsistencies. Every dashboard going live goes through the same rigorous pass.</p><p>I prototyped the live dashboards in v0 and Replit, and used ChatGPT and Claude to spec 10+ more across the pipeline modules, from drill-downs to role-based access.</p></DMMore></div></div>
    <div className="mose"><h3 className="mosh">Impact</h3>
      <div className="dm-imp">
        <div className="dm-imp-c big"><div className="dm-imp-n">40+</div><p>metrics defined across the 5 live dashboards, each mapped to its calculation logic, data source and visualisation.</p></div>
        <div className="dm-imp-c"><div className="dm-imp-t">Adoption</div><p>All five live dashboards adopted by the stakeholder groups they were built for.</p></div>
        <div className="dm-imp-c"><div className="dm-imp-t">Operational dependency</div><p>Collections runs on the Collections Dashboard. Used daily across leadership, ops, finance and accounts, the process would stall without it.</p></div>
        <div className="dm-imp-c"><div className="dm-imp-t">Organisational visibility</div><p>One view of collections, occupancy and unit economics across 9 cities and 50 properties, down to beds vacant 60+ days.</p></div>
      </div>
      <div className="imp" style={{marginTop:12}}><p>I didn't just create reporting interfaces. I built an analytics foundation that lets every layer of the organisation, from founders to on-ground ops, make better-informed operational and strategic decisions. And for the first time, the founders can answer the question that underpins every expansion decision in coliving: <strong>are we actually making money per bed?</strong></p></div>
    </div>
  </div>
</>);}

const ALSO_SHIPPED=[
  {name:"QR Digital Meal Pass",tag:"Ops · Consumer",stat:"20,000+",statL:"meals redeemed",desc:"Meals were checked manually, with no record of who ate what. I designed and shipped QR-based, eligibility-checked redemption that makes every meal traceable, piloted across 3 properties housing 800 IIIT-V students."},
  {name:"KPI Cards across the CRM",tag:"Analytics · Internal",stat:"Daily",statL:"used for decisions",desc:"Conceived KPI Cards across CRM modules, giving founders, city heads, finance and ops at-a-glance KPIs for the first time."},
];
function AlsoShipped(){
  return(
    <><style>{`@media(max-width:640px){.as-card{flex-direction:column;align-items:flex-start!important;gap:12px!important}.as-card>div:last-child{border-left:none!important;padding-left:0!important;border-top:1px solid var(--rule);padding-top:12px;}}`}</style>
    <div className="also-shipped" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:GRID_GAP,marginTop:GRID_GAP}}>
      {ALSO_SHIPPED.map(c=>(
        <div key={c.name} className="as-card" style={{display:"flex",gap:18,alignItems:"center",padding:"18px 22px",background:"var(--paper)",border:"1px solid var(--rule)",borderRadius:18}}>
          <div style={{flexShrink:0,minWidth:96}}>
            <div style={{fontFamily:"var(--h)",fontSize:26,fontWeight:600,color:"var(--plum)",lineHeight:1}}>{c.stat}</div>
            <div style={{fontFamily:"var(--l)",fontSize:10,color:"var(--ink-mu)",letterSpacing:.3,marginTop:4}}>{c.statL}</div>
          </div>
          <div style={{borderLeft:"1px solid var(--rule)",paddingLeft:18}}>
            <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.3,textTransform:"uppercase",color:"var(--ink-mu)",fontWeight:600,marginBottom:3}}>{c.tag}</div>
            <div style={{fontFamily:"var(--h)",fontSize:15,fontWeight:600,color:"var(--ink)",marginBottom:5}}>{c.name}</div>
            <p style={{fontSize:12,color:"var(--ink-mid)",lineHeight:1.6,fontWeight:300,margin:0}}>{c.desc}</p>
          </div>
        </div>
      ))}
    </div></>
  );
}

function LandCarousel({images}){
  const[idx,setIdx]=useState(0);
  const dirRef=useRef(1);
  const hovRef=useRef(false);
  const idxRef=useRef(0);
  useEffect(()=>{
    idxRef.current=idx;
  },[idx]);
  useEffect(()=>{
    const t=setInterval(()=>{
      if(hovRef.current)return;
      const cur=idxRef.current;
      const next=cur+dirRef.current;
      if(next>=images.length-1){dirRef.current=-1;setIdx(images.length-1);}
      else if(next<=0){dirRef.current=1;setIdx(0);}
      else{setIdx(next);}
    },3000);
    return()=>clearInterval(t);
  },[images.length]);
  
  return(
    <div style={{position:"relative",width:"100%",borderRadius:12,overflow:"hidden",border:"1px solid var(--rule)"}}
      onMouseEnter={()=>hovRef.current=true}
      onMouseLeave={()=>hovRef.current=false}>
      {images.map((src,i)=>(
        <img loading="lazy" decoding="async" key={i} src={src} alt=""
          style={{display:"block",width:"100%",height:"auto",position:i===0?"relative":"absolute",top:0,left:0,opacity:i===idx?1:0,transition:"opacity .6s ease",pointerEvents:i===idx?"auto":"none",cursor:"pointer"}}
          onClick={()=>window.open(src,"_blank")}/>
      ))}
      <div style={{position:"absolute",bottom:8,left:"50%",transform:"translateX(-50%)",display:"flex",gap:4,zIndex:2}}>
        {images.map((_,i)=>(
          <div key={i} style={{width:i===idx?14:5,height:5,borderRadius:3,background:i===idx?"rgba(0,0,0,.6)":"rgba(0,0,0,.2)",transition:"width .3s"}}/>
        ))}
      </div>
    </div>
  );
}

function CASAModal(){return(<>
  <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#071814,#0A2420)"}}>
    <LoadingIframe src="https://vaanig-spring-boa-26a.notion.site/ebd//32000c0515c4800f869ed93766eed8e9" title="CASA PRD"/>
    <div className="eml" style={{position:"absolute",top:10,left:10,zIndex:3}}><LogoSVG tool="Notion" size={16}/>CASA Community App — PRD</div>
        <a href="https://vaanig-spring-boa-26a.notion.site/CASA-Community-App-Product-Requirements-Document-32000c0515c4800f869ed93766eed8e9" target="_blank" rel="noreferrer" data-prd-name="CASA_Community_App_PRD" className="emo" style={{position:"absolute",top:10,right:10,zIndex:3}}>Open ↗︎</a>
  </div>
  <div className="mob">
    <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
      <div>
        <div className="moov">Consumer App + CRM · External Client · Boston</div>
        <h2 className="moti" style={{marginBottom:5}}>CASA Suite</h2>
        <p className="mosu" style={{marginBottom:0}}>~50 screens · Full product ownership</p>
      </div>
      <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:6}}>Built with</div>
        <LogoRow tools={["Claude","Replit","Notion"]} size={24}/>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">The Context</h3><div className="mot"><p>CASA — Community as a Service for All — is a Boston-based membership organisation helping graduate students navigate off-campus life: housing, roommate matching, pre-arrival logistics, community connection, and local perks throughout the academic year.</p><p>A first version of the app had been built previously. The client wasn't satisfied — they wanted significant changes and in some areas, a fresh start. The brief I received contained the CASA team's product vision, an app review deck with their direction and critique, a full tech outline, and a comprehensive set of product assets and references. No formal requirements document existed for what they now needed. I wrote it.</p></div></div>
    <div className="mose"><h3 className="mosh">What I Built</h3>
      <div className="mot"><p><em>Member App — 7–8 journeys, ~15 screens.</em> The in-market community layer for active CASA members — graduate students in or arriving in Boston. Covers exclusive local perks and partner discounts, CASA-hosted events (social, cultural, wellness, professional), resources and updates from the CASA team, and support navigation.</p><p><em>CRM — ~35 screens.</em> The operational source of truth for the CASA team — managing members, payments, membership status, events, offers, reminders, and communications across the full member lifecycle. The CRM went through multiple rigorous iterations as I documented issues, flagged backend inconsistencies, and pushed for systematic corrections.</p></div>
      {/* 6 portrait app screenshots — auto-sliding carousel with bounce scroll */}
    <HorizScrollCarousel images={[SS.casaFirstScreen,SS.casaOnboard,SS.casaEvents,SS.casaEvDetail,SS.casaPerks,SS.casaBlog]}/>
    </div>
    <div className="mose"><h3 className="mosh">How I Led the Build</h3><div className="mot"><p>Every product decision — how each journey should flow, where to simplify, what to defer — was mine to make. I enforced implementation of UI fixes sprint-wise within days of the initial release rather than delaying launch, ensuring the client received a clean experience from day one.</p><p>I conducted pre-release acceptance testing on both the app and the CRM — raising UI/UX issues, backend inconsistencies, and gaps that had emerged during development. For an external client product, the quality bar was non-negotiable.</p></div></div>
    <div className="mose"><h3 className="mosh">CRM Screenshots</h3>
      <LandCarousel images={[SS.casaCrm1,SS.casaCrm2,SS.casaCrm3,SS.casaCrm4]}/>
    </div>
    <div className="mose"><h3 className="mosh">Impact</h3><div className="imp"><p><strong>~50 screens across app and CRM, live and serving CASA members in Boston</strong> — the complete operational and community infrastructure for a graduate student membership organisation, delivered end-to-end.</p></div></div>
  </div>
</>);}

function ParentModal(){
  const vidSrc="/images/Parent App_My HooLiv_Screen_Recording_compressed.mp4";
  return(<>
    <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#080820,#101038)"}}>
      <LoadingIframe src="https://vaanig-spring-boa-26a.notion.site/ebd//2cd00c0515c4805fbdf1ef7fbc592c98" title="Parent App PRD"/>
      <div className="eml" style={{position:"absolute",top:10,left:10,zIndex:3}}><LogoSVG tool="Notion" size={16}/>Parent Access Module — Specs</div>
      <a href="https://vaanig-spring-boa-26a.notion.site/Parent-Access-Module-UX-Led-Product-Specification-2cd00c0515c4805fbdf1ef7fbc592c98" target="_blank" rel="noreferrer" data-prd-name="Parent_Access_Module_PRD" className="emo" style={{position:"absolute",top:10,right:10,zIndex:3}}>Open ↗︎</a>
    </div>
    <div className="mob">
    <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
      <div>
        <div className="moov">Retention & Trust · Consumer Product · 5,000+ Users</div>
        <h2 className="moti" style={{marginBottom:5}}>HooLiv Parent App & Outpass System</h2>
        <p className="mosu" style={{marginBottom:0}}>Live and serving 5,000+ tenants and their parents</p>
      </div>
      <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:6}}>Built with</div>
        <LogoRow tools={["ChatGPT","Genspark","Notion","Figma"]} size={24}/>
      </div>
    </div>
    <ImpactTiles label="Before → After" tiles={[
      ["88%","of outpasses approved in the app last month"],
      ["0 → 100%","of outpass requests now go to a parent"],
      ["Memory → App","outpass records, replacing guard recall and paper registers"],
    ]}/>
      <div className="mose"><h3 className="mosh">The Problem</h3><div className="mot"><p>HooLiv houses 5,000+ students across India. Their parents had no digital touchpoint with the accommodation their child was living in — no visibility into payments, no way to receive or act on notices, no connection to the services available. And when a student needed to leave the property for a late outing, a home visit, or an emergency, the approval process was entirely manual — creating accountability gaps and leaving parents with no real peace of mind.</p><p>The problem wasn't just operational or UX friction. It was a trust deficit at scale.</p></div></div>
      <div className="mose"><h3 className="mosh">What I Built</h3>
        <ul className="moli"><li><strong>Outpass Mechanism</strong> — tenants initiate requests; parents approve or reject digitally across outpass types: late outing, home visit, emergency, general. For situations where a parent is unreachable, the warden can coordinate by call and upload a handwritten approval photo as an operational exception path.</li><li><strong>Payment & Dues Tracking</strong> — parents view invoices, balances, and payment history in real time.</li><li><strong>Property Notices</strong> — management pushes hostel, city, or pan-India level updates directly to parents.</li><li><strong>VAS Discovery</strong> — parents can see and explore the services available to their child.</li></ul>
        <HorizScrollCarousel
          before={[SS.outpassTenant,SS.outpassDetail]}
          videoSrc={vidSrc}
          after={[SS.parentPay,SS.parentHome,SS.parentHome2]}
        />
      </div>
      <div className="mose"><h3 className="mosh">How I Led the Build</h3><div className="mot"><p>The outpass mechanism was the most complex piece — a multi-state flow spanning tenant, parent, warden, and system, with notification logic, fallback paths, and real-world edge cases that only surfaced through close collaboration with ops stakeholders during the build.</p><p>Pre-release acceptance testing is where the real work happened. Development had moved fast, and a significant number of UI/UX issues, incomplete states, and design details had accumulated during the build. I documented and raised every one, getting everything addressed before release. The standard wasn't "does it work." It was "would a parent trust this."</p></div></div>
      <div className="mose"><h3 className="mosh">Impact</h3><div className="imp"><p>Live and serving <strong>5,000+ tenants and their parents</strong>. Outpass review, dues, notices and VAS are all self-serve, replacing warden calls and manual follow-ups, and turning a fragmented, manual trust layer between HooLiv, students and their families into one in-app experience.</p></div></div>
    </div>
  </>);
}

function LMSModal(){return(<>
  <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#050E0C,#091A14)"}}>
    <div style={{position:"absolute",inset:0,transform:"scale(0.9)",transformOrigin:"top center",width:"112%",height:"112%",marginLeft:"-6%"}}>
      <LoadingIframe src="https://v0-leave-management-prototype-sand.vercel.app/" title="LMS Prototype"/>
    </div>
    <div className="eml" style={{position:"absolute",top:10,left:10,zIndex:3}}><LogoSVG tool="v0" size={16}/>LMS Prototype</div>
    <a href="https://v0-leave-management-prototype-sand.vercel.app/" target="_blank" rel="noreferrer" className="emo" style={{position:"absolute",top:10,right:10,zIndex:3}}>Open ↗︎</a>
  </div>
  <div className="mob">
    <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
      <div>
        <div className="moov">Operations & Internal Tools · 0→1</div>
        <h2 className="moti" style={{marginBottom:5}}>Leave Management System</h2>
        <p className="mosu" style={{marginBottom:0}}>~100% adoption · 283 employees in 9 cities · ~250 requests a month</p>
      </div>
      <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:6}}>Built with</div>
        <LogoRow tools={["ChatGPT","v0","Replit","Notion"]} size={24}/>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">The Problem</h3><div className="mot"><p>Leave applications happened over WhatsApp and Excel. No approval workflow, no leave balances, no audit trail, no analytics. I identified this as a solvable ops gap — scoped the solution, defined the requirements, and proposed building a proper system.</p><p>Before writing a single requirement, I collaborated with the COO to understand the HR policies that would govern the new system — and where those policies could be made more practical. One example: medical or death certificate uploads were originally required for sick and bereavement leave regardless of duration. I pushed for a more human-centered rule — certificates required only if the leave exceeded 3 days. That kind of policy-to-product translation was baked into the PRD from the start.</p></div></div>
    <div className="mose"><h3 className="mosh">PRD</h3>
      <div style={{position:"relative",borderRadius:12,overflow:"hidden",border:"1px solid var(--rule)",height:380,background:"var(--cream)"}}>
        <div className="eml"><LogoSVG tool="Notion" size={16}/>Leave Management System — PRD</div>
        <LoadingIframe src="https://vaanig-spring-boa-26a.notion.site/ebd//30b00c0515c480b8b5fefe82d73f739d" title="Leave Management System — PRD" style={{height:"calc(100% + 60px)",marginTop:"-1px"}}/>
      </div>
      <a href="https://vaanig-spring-boa-26a.notion.site/Leave-Management-System-PRD-30b00c0515c480b8b5fefe82d73f739d" target="_blank" rel="noreferrer" data-prd-name="LMS_PRD" style={{display:"inline-flex",alignItems:"center",gap:5,marginTop:8,fontSize:11.5,color:"var(--plum)",fontFamily:"var(--l)",textDecoration:"none",fontWeight:600}}>Open full PRD in Notion ↗︎</a>
    </div>
    <div className="mose"><h3 className="mosh">What I Built</h3>
      <p style={{fontSize:13,color:"var(--ink-mu)",marginBottom:10,fontWeight:300}}>Full-stack LMS across in-ops mobile app and web-based Employee Self-Service Portal, built on Replit:</p>
      <ul className="moli"><li>Multi-type leave calculations and tracking</li><li>Leave application and record management</li><li>Manager approval queues</li><li>Compensatory off mechanics</li><li>Team leave overview</li><li>Attendance regularisation</li><li>Admin analytics panel</li></ul>
    </div>
    <div className="mose"><h3 className="mosh">The Quality Story</h3><div className="qual"><p>The web portal was built in a delivery-first culture, without a formal PRD, using AI tools directly. When I tested it, the issues were extensive — calculation errors, incorrect logic across leave types, poor UI/UX decisions, API inconsistencies that replicated across the mobile app, and one leave type designed entirely wrong from the ground up.</p><p style={{marginTop:10}}>I caught and documented all of it. On the incorrectly designed leave type, I held firm — shipping wrong calculation logic from day one was not a trade-off worth making. That leave type was pulled from launch scope and queued for correction in the next phase.</p></div></div>
    <div className="mose" style={{display:"flex",justifyContent:"center"}}>
      <HorizScrollCarousel images={[SS.lmsDash,SS.lmsHistory,SS.lmsManage,SS.lmsRecord]}/>
    </div>
    <div className="mose"><h3 className="mosh">The Launch</h3><div className="mot"><p>I led the first org-wide product walkthrough call — 200+ employees. I demonstrated both the app and the web portal live, walked everyone through all leave types, their specific rules, caveats, and practical edge cases. I owned the pending fixes transparently and set expectations for Phase 2. The CEO acknowledged the work publicly on the org WhatsApp group after the call.</p></div></div>
    <div className="mose"><h3 className="mosh">Impact</h3><div className="imp"><p><strong>~100% adoption across 283 employees in 9 cities</strong>, handling <strong>~250 leave requests a month</strong> with approval queues and admin analytics, where no system existed before. It is the only leave management infrastructure the company has.</p></div></div>
  </div>
</>);}

function B2BModal(){return(<>
  <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#0E0606,#1C0A0A)"}}>
    <div style={{position:"absolute",inset:0,width:"125%",height:"125%",marginLeft:"-12.5%",transform:"scale(0.8)",transformOrigin:"top center"}}>   {/* HEADER — B2B Customer Record prototype at 80% zoom */}
      <LoadingIframe src="https://v0-b2-b-customer-record.vercel.app/" title="B2B Customer Record"/>
    </div>
    <div className="eml" style={{position:"absolute",top:10,left:10,zIndex:3}}><LogoSVG tool="v0" size={16}/>B2B Customer Record</div>
    <a href="https://v0-b2-b-customer-record.vercel.app/" target="_blank" rel="noreferrer" className="emo" style={{position:"absolute",top:10,right:10,zIndex:3}}>Open ↗︎</a>
  </div>
  <div className="mob">
    <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
      <div>
        <div className="moov">Revenue Operations · Discovery-Led</div>
        <h2 className="moti" style={{marginBottom:5}}>B2B Customer Invoices Module</h2>
        <p className="mosu" style={{marginBottom:0}}>On-time payment 75% → ~97% · 50 B2B clients · ~10 min saved per invoice</p>
      </div>
      <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:6}}>Built with</div>
        <LogoRow tools={["ChatGPT","v0","Bolt","Notion","Claude"]} size={24}/>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">The Problem</h3><div className="mot"><p>I started with a user interview with the Accounts Head. What I found was a recurring, high-frequency billing process entirely held together by Tally, email, and informal follow-ups — with no transparency, no standardisation, and no structure.</p><p>Region heads raised invoice requests informally. Accounts created invoices manually in Tally and tracked status through a combination of memory and chasing. A business stakeholder interview confirmed the opacity extended upward too — city heads had no invoice visibility, and finance had no B2B billing analytics at all. This was a process that had clearly never been looked at through a product lens.</p></div></div>
    <div className="mose"><h3 className="mosh">PRD</h3>
    <div style={{position:"relative",borderRadius:12,overflow:"hidden",border:"1px solid var(--rule)",height:380,background:"var(--cream)"}}>
      <div className="eml"><LogoSVG tool="Notion" size={16}/>Invoice Creation & Email Dispatch for B2B Customers — PRD</div>
      <LoadingIframe src="https://vaanig-spring-boa-26a.notion.site/ebd//29300c0515c480fba1f9e714d5955d6a" title="B2B PRD" style={{height:"calc(100% + 60px)",marginTop:"-1px"}}/>
    </div>
            <a href="https://vaanig-spring-boa-26a.notion.site/Invoice-Creation-Email-Dispatch-for-B2B-Customers-PRD-29300c0515c480fba1f9e714d5955d6a" target="_blank" rel="noreferrer" data-prd-name="B2B_Invoice_PRD" style={{display:"inline-flex",alignItems:"center",gap:5,marginTop:8,fontSize:11.5,color:"var(--plum)",fontFamily:"var(--l)",textDecoration:"none",fontWeight:600}}>Open full PRD in Notion ↗︎</a>
    </div>
    <div className="mose"><h3 className="mosh">The Opportunity</h3><div className="mot"><p>Integrating B2B invoice creation and dispatch into the CRM would centralise both revenue streams under one system of record — enabling analytics, automation, and future extensions (GST pipeline, reminders, reporting) on top of a unified data layer.</p></div></div>
    <div className="mose"><h3 className="mosh">What I Built</h3>
      <ul className="moli"><li><strong>Integrated invoice creation, preview, email dispatch, and tracking</strong> inside the CRM — no Tally dependency.</li><li><strong>Standardised invoice request procedure for region heads</strong> — no more informal back-and-forth.</li><li><strong>Self-serve invoice status visibility for city heads</strong> — no escalation needed.</li><li><strong>Real-time B2B billing analytics for finance and leadership</strong> — a first.</li><li><strong>Comprehensive SOP</strong> — org-wide, covering accounts team workflows and ops staff responsible for city-wise B2B customer invoices.</li></ul>
    </div>
    <div className="mose">
      <div style={{position:"relative",borderRadius:12,overflow:"hidden",border:"1px solid var(--rule)",height:280}}>
        <div style={{position:"absolute",inset:0,width:"112%",height:"112%",marginLeft:"-6%",transform:"scale(0.9)",transformOrigin:"top center"}}>  {/* Invoice Module prototype at 90% zoom after What I Built */}
          <LoadingIframe src="https://v0-invoice-module-requirements.vercel.app/" title="Invoice Module"/>
        </div>
        <div className="eml" style={{position:"absolute",top:10,left:10,zIndex:3}}><LogoSVG tool="v0" size={16}/>New Invoice — Add, Preview, Send</div>
        <a href="https://v0-invoice-module-requirements.vercel.app/" target="_blank" rel="noreferrer" className="emo" style={{position:"absolute",top:10,right:10,zIndex:3}}>Open ↗︎</a>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">How I Led the Build</h3><div className="mot"><p>A region head during the walkthrough and user testing complimented the product for being intuitive — exactly the signal you want from the user you built it for. Iterations are ongoing: recently collaborated with the CFO and Accounts Head to add a Credit Note feature, expanding the module's billing capabilities.</p></div></div>
    <div className="mose">
      <div className="b2b-ss-row" style={{display:"flex",gap:8}}>
        <div style={{flex:1,borderRadius:8,overflow:"hidden",border:"1px solid var(--rule)",cursor:"pointer"}} onClick={()=>window.open(SS.b2b1,"_blank")}>
          <img loading="lazy" decoding="async" src={SS.b2b1} alt="" style={{width:"100%",height:"auto",display:"block"}}/>
        </div>
        <div style={{flex:1,borderRadius:8,overflow:"hidden",border:"1px solid var(--rule)",cursor:"pointer"}} onClick={()=>window.open(SS.b2b2,"_blank")}>
          <img loading="lazy" decoding="async" src={SS.b2b2} alt="" style={{width:"100%",height:"auto",display:"block"}}/>
        </div>
      </div>
    </div>
    <div className="mose"><h3 className="mosh">Impact</h3><div className="imp"><p><strong>On-time payment rose from 75% to ~97%</strong> across 50 B2B clients, with <strong>~10 minutes saved per invoice</strong> for an accounts team of 5. Run as a DMAIC project, it also gave CXOs and city heads live invoice visibility, a standardised request procedure for region heads, and real-time B2B billing analytics for finance. None of it existed before.</p></div></div>
  </div>
</>);}

const MODAL_MAP={dashboards:DashModal,casa:CASAModal,parentapp:ParentModal,lms:LMSModal,b2b:B2BModal};
function CaseModal({id,onClose}){
  const Comp=MODAL_MAP[id];
  useEffect(()=>{document.body.style.overflow="hidden";return()=>{document.body.style.overflow="";};},[]);
  if(!Comp)return null;
  return(<div className="mo" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><button className="moc" onClick={onClose}>×</button><Comp/></div></div>);
}

// ─── PM THINKING ──────────────────────────────────────────────────────────────
const ANALYSES=[
  {id:"legistify",company:"Legistify",type:"Product Analytics · Live Dashboard",title:"Finding Where a Litigation Product Leaks Value",
   preview:"When hearing outcomes go unrecorded and AI credits run dry mid-month, legal teams quietly stop trusting their tool. My dashboard shows a PM where that's happening, from the whole org down to one person, and what to fix first.",
   ctaLabel:"Explore the Dashboard",tools:["Claude"],
   cardImage:"/images/legistify-org.jpg",
   sc:{"--sc":"rgba(36,30,72,.93)","--sm":"rgba(36,30,72,.45)","--sch":"rgba(36,30,72,.97)","--smh":"rgba(36,30,72,.82)"}},
  {id:"support-agent",company:"B2B SaaS",type:"Launch Strategy · Case Study",title:"The AI Agent the Average Said Not to Build",
   preview:"Only 25% of tickets could be automated, so the average said don't build. For the smallest, highest-churn customers it was 60%. I turned a cost project into a retention bet, then planned how to launch the agent without ever leaving a customer worse off.",
   ctaLabel:"Read the Playbook",tools:["Claude"],chips:["Agentic AI","Trust & Safety","Ops Maths"],
   cardImage:"/images/agent-playbook.png",cardImageStyle:{width:"100%",objectFit:"cover",objectPosition:"top",background:"#F9F7F1"},cardImageClass:"an-img-m",
   sc:{"--sc":"rgba(96,18,24,.93)","--sm":"rgba(96,18,24,.45)","--sch":"rgba(96,18,24,.97)","--smh":"rgba(96,18,24,.82)"}},
  {id:"multiplayer",company:"Multiplayer Gaming",type:"Product Case Study",title:"Improving Player Retention in a Multiplayer Game",
   preview:"D30 retention declining 28% → 18% over 6 months. Lifecycle analysis, feature decomposition, cohort reasoning, and a prioritised hypothesis framework.",
   link:"https://vaanig-spring-boa-26a.notion.site/Improving-Player-Retention-in-a-Multiplayer-Game-Growth-PM-Case-34100c0515c480bbbe08f80c6446c1ce?pvs=143",
   embedLink:"https://vaanig-spring-boa-26a.notion.site/ebd//34100c0515c480bbbe08f80c6446c1ce",
   linkedinPost:"https://www.linkedin.com/posts/vaani-gupta_productmanagement-productcase-userretention-activity-7450518670012981248-CWJa",
   sc:{"--sc":"rgba(24,30,52,.93)","--sm":"rgba(24,30,52,.45)","--sch":"rgba(24,30,52,.97)","--smh":"rgba(24,30,52,.82)"},
   content:{scenario:"D30 retention declining from 28% → 18% over 6 months. D7 stable at ~42%. Churn concentrated in Week 2–4.",approach:["Lifecycle analysis — narrowed focus to mid-game experience (Week 2–4) as primary drop zone","Feature decomposition — mapped key systems: progression, core gameplay loop, reward systems, social features, live events","Cohort-based reasoning — identified where retention curves diverge across cohorts","Data + qualitative signal triangulation — retention curves, funnel drop-offs, session trends, community feedback clusters"],hypotheses:[{h:"H1: Progression pacing & reward dissatisfaction",detail:"As players move beyond early gameplay, progression slows, rewards feel less meaningful, and effort-per-reward ratio deteriorates.",prob:"High"},{h:"H2: Gameplay frustration — matchmaking / difficulty",detail:"Churn spikes after matches or loss streaks. Skill-based matchmaking improvements as solutions.",prob:"Medium"},{h:"H3: Content fatigue",detail:"Event participation declining — players complete loops but don't return.",prob:"Low"},{h:"H4: Monetisation friction — pay-to-win perception",detail:"Higher churn among non-paying users, fairness complaints in community forums.",prob:"Medium"}],solutions:"Smooth difficulty spikes + catch-up mechanics; increase reward frequency and milestone-based incentives; introduce quests, streaks, challenges; social nudges (guild prompts, co-op incentives).",metrics:true,primaryMetric:"D30 Retention",supporting:["Progression rate (levels gained over time)","Session frequency","Feature engagement (quests, rewards, events)"],guardrails:["Content consumption rate (avoid burnout)","Monetisation balance (avoid over-generosity)","Player fairness perception scores"]}},
  {id:"whatsapp",company:"WhatsApp Business + Shopify",type:"Product Requirements Document",title:"Enhancing WhatsApp Business App for Shopify Merchants",
   preview:"Enabling Shopify merchants to streamline sales, improve engagement, and simplify order fulfilment within WhatsApp Business — addressing cart abandonment, COD fraud, and operational overhead.",
   link:"https://vaanig-spring-boa-26a.notion.site/Improving-WhatsApp-Business-App-for-Shopify-1b300c0515c48089b74ac11e8fdaedc3",
   embedLink:"https://vaanig-spring-boa-26a.notion.site/ebd//1b300c0515c48089b74ac11e8fdaedc3",
   sc:{"--sc":"rgba(20,48,40,.93)","--sm":"rgba(20,48,40,.45)","--sch":"rgba(20,48,40,.97)","--smh":"rgba(20,48,40,.82)"},
   content:{scenario:"Shopify merchants rely on WhatsApp Business as a primary sales and customer engagement channel, but fragmented workflows — manual product syncing, no order tracking integration, limited automation, COD fraud — are creating lost sales and operational overhead.",user:"Sukanya Mehta, 28, Mumbai — solo SME jewelry brand owner (Shingle Creations) using WhatsApp Business + Shopify + Instagram.",features:[{priority:"P1",name:"Smart WhatsApp-Shopify Integration Hub",desc:"Auto-sync product listings, import orders, integrate chats into Shopify CRM"},{priority:"P1",name:"AI-Powered Cart Recovery & Upselling",desc:"Personalised WhatsApp cart reminders, smart upsells/cross-sells"},{priority:"P1",name:"WhatsApp-Based Instant Checkout & Payment Links",desc:"Complete purchases via UPI, Razorpay, Stripe within WhatsApp"},{priority:"P1",name:"COD Verification & Smart RTO Prevention",desc:"Automated confirmation, OTP verification, prepaid nudge"},{priority:"P2",name:"Automated Order Tracking & Proactive Support"},{priority:"P2",name:"Smart WhatsApp CRM"},{priority:"P2",name:"AI-Based Product Discovery & WhatsApp Storefront"},{priority:"P3",name:"WhatsApp Multi-Agent Support for Teams"},{priority:"P3",name:"Marketing Insights & Performance Dashboard"},{priority:"P3",name:"WhatsApp Business API Lite for Small Merchants"}],wireframes:"Wireframes built for: Instant Checkout, Automated Order Tracking, Marketing Insights Dashboard, API Lite interface.",solutions:"Prioritised P1 features address the highest-impact pain points: cart recovery, seamless checkout, COD fraud reduction, real-time order tracking.",metrics:true,primaryMetric:"Abandoned Cart Recovery Rate",supporting:["COD Fraud/RTO% reduction","WhatsApp-to-purchase conversion rate","Merchant adoption rate"],guardrails:["Order status inquiry volume (reduction signal)","Merchant satisfaction score","API Lite adoption vs full API"]}},
  {id:"zomato",company:"Zomato",type:"Root Cause Analysis",title:"20% MoM Drop in Average Order Value",
   preview:"Eliminated low-probability causes first. Focused on three high-signal hypotheses including ordering flow bugs and Group Ordering feature interference.",
   sheetUrl:"https://docs.google.com/spreadsheets/d/1KTgmZ0dlZ73ZWdTiEeplUXJLIx4uXu-o/edit",
   sc:{"--sc":"rgba(75,28,52,.93)","--sm":"rgba(75,28,52,.45)","--sch":"rgba(75,28,52,.97)","--smh":"rgba(75,28,52,.82)"},
   content:{scenario:"20% month-over-month drop in Average Order Value with no specific region or segment affected.",eliminated:"Metric logging errors, seasonality (prior month had a holiday-driven surge), demographic shifts, regulatory changes.",hypotheses:[{h:"Competitive pricing pressure",detail:"Competitors offering better per-order deals, nudging users toward smaller Zomato orders.",prob:"Medium"},{h:"Ordering flow bug",detail:"A technical barrier preventing basket increases or showing incorrect availability. Identified Functional, Performance, Availability, and API testing paths to isolate this.",prob:"High"},{h:"Group Ordering feature interference",detail:"Feature released Aug 2024 introduced additional steps into a flow that directly influences cart size. Regression testing + A/B testing recommended.",prob:"High"}],solutions:"Targeted competitive promotions; regression and A/B testing across the ordering flow; UX analysis of Group Ordering's downstream impact on individual order value.",metrics:true,primaryMetric:"Average Order Value (MoM)",supporting:["Session-to-add-to-cart rate","Cart abandonment rate","Basket size distribution"],guardrails:["Revenue per order (avoid cannibalising through heavy discounting)","Group Ordering feature adoption"]}},
  {id:"netflix",company:"Netflix",type:"Root Cause Analysis",title:"20% QoQ Subscription Cancellation Spike",
   preview:"Eliminated strong-moat factors. Assessed 9 possible root causes across competitive pressure, pricing sensitivity, subscription fatigue, content fatigue, and behavioural shifts.",
   sheetUrl:"https://docs.google.com/spreadsheets/d/1KTgmZ0dlZ73ZWdTiEeplUXJLIx4uXu-o/edit?gid=392619316#gid=392619316",
   sc:{"--sc":"rgba(70,32,18,.93)","--sm":"rgba(70,32,18,.45)","--sch":"rgba(70,32,18,.97)","--smh":"rgba(70,32,18,.82)"},
   content:{scenario:"20% quarter-over-quarter increase in subscription opt-outs with no specific segment or region driving it.",eliminated:"Strong-moat factors eliminated first — content library quality, UX standards, localisation depth, and brand loyalty scores.",hypotheses:[{h:"Competitor content advantage",detail:"Live sports (IPL, ICC, FIFA) on Amazon Prime and Disney+ Hotstar pulling users who don't find equivalent value in Netflix.",prob:"High"},{h:"Health consciousness / screen time awareness",detail:"Rising awareness of passive screen overconsumption reducing streaming stickiness.",prob:"High"},{h:"Subscription rationalisation",detail:"Users choosing between too many streaming services — Netflix not always winning the kept-vs-cancelled decision.",prob:"Medium"},{h:"Content fatigue",detail:"Users completing the shows they wanted to watch and not finding new compelling reasons to stay.",prob:"Medium"}],solutions:"Deeper regional content investment; broader telecom and DTH partnerships; sustained enforcement of household sharing policy.",metrics:true,primaryMetric:"Subscription Retention Rate (QoQ)",supporting:["D30 reactivation rate","Content engagement depth per subscriber","Churn by content genre"],guardrails:["ARPU (avoid over-discounting to retain)","Content budget ROI","Brand perception scores"]}},
];

// ─── PM THINKING: shared bits for the Legistify and FieldAssist modals ─────────
const FA_PROTO="https://beverages-seasonality.vaanigupta01.workers.dev/#/home";
const FA_DECK="https://drive.google.com/file/d/1KSlKJ-uxoKhHCt5TZuF-cctOWz4SbzqG/view?usp=sharing";
const LG_DASH="https://litigation-pulse.vaanigupta01.workers.dev/#/org";
const LG_INSIGHTS="https://claude.ai/artifact/ATVHhQg81z4uXigP1ADoVs";
const LG_DICTIONARY="https://claude.ai/artifact/BGDcMN4MFS9ZE9HZo7tRAL";
// Mobile carousel in the FieldAssist modal. Add any new fa-*.jpg here.
const FA_SHOTS=["/images/fa-landing.jpg","/images/fa-shop.jpg","/images/fa-schemes.jpg","/images/fa-order.jpg","/images/fa-placed.jpg","/images/fa-leaderboard.jpg","/images/fa-marathi.jpg"];

function useMedia(q){
  const get=()=>typeof window!=="undefined"&&window.matchMedia?window.matchMedia(q).matches:false;
  const[m,setM]=useState(get);
  useEffect(()=>{const mq=window.matchMedia(q);const f=()=>setM(mq.matches);f();mq.addEventListener?mq.addEventListener("change",f):mq.addListener(f);return()=>{mq.removeEventListener?mq.removeEventListener("change",f):mq.removeListener(f);};},[q]);
  return m;
}
function BuiltWith({items,align="right"}){
  return(<div>
    <div style={{fontFamily:"var(--l)",fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:"var(--ink-mu)",marginBottom:6}}>Built with</div>
    <div style={{display:"flex",flexWrap:"wrap",gap:"8px 14px",justifyContent:align==="right"?"flex-end":"flex-start"}}>
      {items.map(([tool,label])=><span key={tool} style={{display:"inline-flex",alignItems:"center",gap:7,fontFamily:"var(--l)",fontSize:12,color:"var(--ink-mid)"}}><LogoSVG tool={tool} size={24}/>{label}</span>)}
    </div>
  </div>);
}
function MoveChips({items}){
  return(<div className="an-chips">
    {items.map(([label,from,to],i)=><span key={i} className="an-chip">{label&&<span>{label}</span>}<span>{from}</span><span className="an-chip-ar">→</span><strong>{to}</strong></span>)}
  </div>);
}
function OpenPill({href,prd,label="Open ↗︎",style={},className=""}){
  return <a href={href} target="_blank" rel="noreferrer" className={"emo "+className} data-prd-name={prd} style={{position:"absolute",top:10,right:10,zIndex:3,...style}}>{label}</a>;
}
const AN_CSS=`
.an-chips{display:flex;flex-wrap:wrap;gap:6px;}
.an-chip{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;font-family:var(--l);font-size:11px;line-height:1.35;padding:4px 11px;border-radius:20px;background:var(--paper);border:1px solid var(--rule);color:var(--ink-mu);max-width:100%;}
.an-chip strong{color:var(--forest);font-weight:600;}.an-chip-ar{color:var(--plum);}
.an-guard{margin-top:14px;padding:9px 13px;background:rgba(184,134,46,.06);border-radius:8px;border:1px solid rgba(184,134,46,.18);font-size:12.3px;color:var(--ink-mid);line-height:1.6;font-weight:300;}
.an-guard b{font-family:var(--l);font-size:10px;letter-spacing:.5px;text-transform:uppercase;color:var(--gold);font-weight:600;margin-right:6px;}
.an-sig{background:var(--paper);border:1px solid var(--rule);border-left:4px solid var(--acc);border-radius:12px;padding:18px 20px 16px;margin-bottom:14px;}
.an-sig-hd{display:flex;align-items:center;gap:11px;margin-bottom:14px;}
.an-sig-no{width:28px;height:28px;border-radius:50%;background:var(--acc);color:white;font-family:var(--l);font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.an-sig-ti{font-family:var(--h);font-size:16.5px;font-weight:600;color:var(--ink);line-height:1.3;}
.an-sig-bd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:22px;}
.an-sig-bd p{font-size:12.8px;color:var(--ink-mid);line-height:1.7;font-weight:300;}
.an-sig .ms{color:var(--acc);margin-bottom:6px;}
.an-sig .moli li{font-size:12.8px;margin-bottom:6px;}.an-sig .moli li::before{background:var(--acc);}
.an-areas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px;}
.an-area{padding:13px 15px 14px;background:var(--paper);border:1px solid var(--rule);border-radius:12px;position:relative;overflow:hidden;}
.an-area::after{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,var(--plum),rgba(155,45,94,.15));}
.an-area-no{font-family:var(--l);font-size:10px;letter-spacing:1px;color:var(--plum);font-weight:600;margin-bottom:4px;}
.an-area-nm{font-family:var(--h);font-size:14.5px;font-weight:600;color:var(--ink);line-height:1.25;margin-bottom:3px;}
.an-area-ds{font-size:12px;color:var(--ink-mu);line-height:1.5;font-weight:300;}
.an-feats{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.an-feat{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;background:var(--paper);border:1px solid var(--rule);border-radius:12px;font-size:12.8px;line-height:1.6;color:var(--ink-mid);font-weight:300;transition:border-color .2s,transform .2s;}
.an-feat:last-child:nth-child(odd){grid-column:1/-1;}
.an-feat:hover{border-color:var(--plum-b);transform:translateY(-2px);}
.an-feat strong{color:var(--ink);font-weight:600;}
.an-feat-ic{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.an-recs{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:12px;align-items:stretch;}
.an-sg{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:stretch;}
.an-sg>div{padding:12px 16px;border-radius:10px;}
.an-steps{position:relative;margin:4px 0 0;padding:0;list-style:none;}
.an-steps li{position:relative;padding:0 0 18px 40px;font-size:13.3px;color:var(--ink-mid);line-height:1.7;font-weight:300;}
.an-steps li:last-child{padding-bottom:4px;}
.an-steps li::before{content:'';position:absolute;left:12px;top:24px;bottom:0;width:2px;background:var(--rule);}
.an-steps li:last-child::before{display:none;}
.an-steps .an-dot{position:absolute;left:0;top:0;width:26px;height:26px;border-radius:50%;background:var(--plum);color:white;font-family:var(--l);font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;}
.an-steps strong{color:var(--ink);font-weight:600;}
.an-link-card{display:flex;align-items:center;gap:14px;padding:16px 18px;background:var(--paper);border:1px solid var(--rule);border-radius:12px;text-decoration:none;color:inherit;transition:border-color .2s;}
.an-link-card:hover{border-color:var(--plum-b);}
.an-phones{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:3%;}
.an-phones img{width:28%!important;height:auto!important;aspect-ratio:720/1342;max-height:90%;object-fit:cover;object-position:top;border-radius:12px;box-shadow:0 10px 28px rgba(40,25,5,.28);display:block;}
.fa-modal{max-width:1180px!important;height:calc(100vh - 56px);display:grid;grid-template-columns:auto minmax(0,1fr);margin:0 auto!important;}
.fa-left{position:relative;min-height:0;background:var(--iv);border-right:1px solid var(--rule);}
.fa-full{position:absolute;left:calc(100% - 17px);bottom:18px;z-index:5;height:34px;max-width:34px;padding:0 10px;border-radius:17px;background:var(--paper);border:1px solid var(--plum-b);box-shadow:0 0 0 4px rgba(155,45,94,.1),0 6px 18px rgba(155,45,94,.28);display:flex;align-items:center;gap:7px;overflow:hidden;white-space:nowrap;text-decoration:none;color:var(--plum);font-family:var(--l);font-size:11px;font-weight:600;transition:max-width .3s ease,background .2s,color .2s;}
.fa-full svg{flex-shrink:0;}.fa-full span{opacity:0;transition:opacity .2s;}.fa-full:hover span,.fa-full:focus-visible span{opacity:1;}
.fa-full:hover,.fa-full:focus-visible{max-width:220px;background:var(--plum);color:white;}
.fa-right{overflow-y:auto;min-height:0;}
.fa-moc{right:max(32px,calc(50% - 576px))!important;}
@media(max-width:760px){.an-sig-bd{grid-template-columns:1fr;gap:12px;}}
@media(max-width:640px){
  .an-feats,.an-sg,.an-recs{grid-template-columns:1fr;}
  .an-areas{grid-template-columns:1fr 1fr;}
}
@media(max-width:420px){
  .an-areas{grid-template-columns:1fr;}
  .an-phones{align-items:flex-start;padding-top:58px;}
  .hg-card-an.an-img-card{min-height:540px!important;}
  .an-img-m{object-position:50% 54px!important;}
  .hg-card-an.an-img-card .hgsc{background:linear-gradient(to top,var(--sc,.9)0%,var(--sc,.9)42%,var(--sm,.55)62%,transparent 80%)!important;}
}
`;

const SA_PLAYBOOK_PDF="https://drive.google.com/file/d/1L2sZ3GtzBJampJdctywXFPbhERbAmqnq/view?usp=drive_link";
const SA_CSS=`
.sa-scroll{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;}
.sa-scroll img{width:100%;display:block;}
.sa-sg{grid-template-columns:minmax(0,2fr) minmax(0,1fr)!important;}
.sa-tests{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px;}
.sa-test{display:flex;gap:9px;align-items:flex-start;padding:10px 13px;background:var(--paper);border:1px solid var(--rule);border-radius:11px;font-size:12.5px;line-height:1.55;color:var(--ink-mid);font-weight:300;}
.sa-test strong{color:var(--ink);font-weight:600;}
.sa-test span.k{flex-shrink:0;width:18px;height:18px;border-radius:50%;background:rgba(42,92,74,.12);color:var(--forest);font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:1px;}
.sa-note{font-size:12.3px;color:var(--ink-mu);margin-top:10px;font-weight:300;line-height:1.65;}
.sa-quote{font-family:var(--h);font-style:italic;font-size:19px;line-height:1.45;color:var(--ink);border-left:3px solid var(--plum);padding:4px 0 4px 18px;margin:2px 0 14px;}
.sa-calc{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;gap:8px;align-items:stretch;margin-top:14px;}
.sa-calc-c{padding:12px 13px;background:var(--paper);border:1px solid var(--rule);border-radius:11px;}
.sa-calc-c .ms{margin-bottom:5px;}
.sa-calc-c div{font-size:12.3px;color:var(--ink-mid);line-height:1.55;font-weight:300;}
.sa-calc-c strong{display:block;font-family:var(--h);font-size:15px;font-weight:600;color:var(--ink);line-height:1.3;margin-bottom:2px;}
.sa-calc-c.end{background:rgba(42,92,74,.06);border-color:rgba(42,92,74,.2);}
.sa-calc-c.end strong{color:var(--forest);}
.sa-ar{display:flex;align-items:center;color:var(--plum);font-family:var(--l);font-size:15px;}
.sa-lessons{display:grid;grid-template-columns:1fr 1fr;gap:8px;counter-reset:sal;}
.sa-lesson{display:flex;gap:11px;align-items:center;padding:11px 14px;background:var(--paper);border:1px solid var(--rule);border-radius:11px;font-size:13px;color:var(--ink);line-height:1.45;font-weight:500;}
.sa-lesson span{flex-shrink:0;width:24px;height:24px;border-radius:50%;background:var(--plum);color:#fff;font-family:var(--l);font-size:11.5px;font-weight:600;display:flex;align-items:center;justify-content:center;}
.sa-lesson:last-child:nth-child(odd){grid-column:1/-1;}
@media(max-width:640px){
  .sa-tests,.sa-lessons{grid-template-columns:1fr;}
  .sa-calc{grid-template-columns:1fr;}
  .sa-ar{justify-content:center;transform:rotate(90deg);height:14px;}
  .sa-open{right:64px!important;}
}
`;

function SupportAgentModal({item,onClose}){
  useEffect(()=>{document.body.style.overflow="hidden";return()=>{document.body.style.overflow="";};},[]);
  const tests=[["Read-only:","shows an invoice, never changes, cancels or refunds one"],["Scoped","to the signed-in user's own account"],["Fetched","from the billing system, never generated"],["Handed to a human","the moment it becomes a dispute"]];
  const steps=[["Offline:","replay past tickets against a regression test set."],["Shadow mode:","the agent drafts answers beside human agents; customers never see them."],["Canary:","live for 5 to 10% of the segment."],["25%, then 50%:","each step held until the guardrails can be read."],["Everyone in the segment.",""]];
  const calc=[["P95 overnight escalations","40",""],["Morning capacity","8 human agents × 5 tickets an hour","= 40 an hour from 8 AM"],["Clears by","about 9 AM",""],["Commitment","Promise 10 AM, aim for 9.","Tighten to 9:30 after a month above 98%."]];
  const lessons=["Let the data decide whether to build","Scope by risk: read before you act, retrieve rather than generate","The model is never the security boundary","Measure outcomes, not usage","A failed interaction never leaves a customer worse off","Earn trust before scale","Promise only what you can keep every day"];
  return(
    <div className="mo" onClick={onClose}>
      <style>{SA_CSS}</style>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="moc" onClick={onClose}>×</button>
        <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"var(--iv)"}}>
          <div className="sa-scroll"><img src="/images/agent-playbook.png" alt="AI Support Agent Launch Playbook, one-page summary" loading="lazy" decoding="async"/></div>
          <OpenPill href={SA_PLAYBOOK_PDF} prd="AI_Support_Agent_Playbook" className="sa-open"/>
        </div>
        <div className="mob">
          <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
            <div>
              <div className="moov">Launch Strategy · Case Study</div>
              <h2 className="moti" style={{marginBottom:5}}>AI Support Agent Launch Playbook</h2>
              <p className="mosu" style={{marginBottom:8}}>When an AI support agent should exist, what it may touch, and how to launch it so a failed answer never costs a customer more than a human would.</p>
              <p style={{fontSize:12,color:"var(--ink-mu)",fontWeight:300,lineHeight:1.6,margin:0}}>A strategy case worked through live across 30 follow-up questions. Nothing here was built, and the numbers come from the scenario.</p>
            </div>
            <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
              <BuiltWith items={[["Claude","Claude"]]}/>
            </div>
          </div>

          <div className="mose"><h3 className="mosh">The Problem</h3>
            <div className="mot"><p>A B2B SaaS team wanted an AI support agent so customers could solve their own problems. Before building anything, I checked whether the tickets justified it. Only 25% could be resolved from existing docs, below the roughly 30% line where better docs and in-product guidance are the cheaper fix. But the average hid the real story: for the smallest, highest-churn customers, 60% were resolvable. If support friction drives their churn, the agent stops being a cost project and becomes a retention lever.</p></div>
            <div className="sol" style={{marginTop:12}}><p><strong>The bet:</strong> a pilot for that one segment, measured on churn against a control group.</p></div>
          </div>

          <div className="mose"><h3 className="mosh">What the Agent May Touch</h3>
            <div className="mot"><p>I clustered the segment's real tickets and scored each type on volume × automatability × risk if wrong × link to churn, then kept the top 3 to 5. Billing disputes, bugs and anything needing judgment stay with humans. Even "Where's my invoice?" ships only if it passes four tests:</p></div>
            <div className="sa-tests">{tests.map(([b,t],i)=><div key={i} className="sa-test"><span className="k">✓</span><div><strong>{b}</strong> {t}</div></div>)}</div>
          </div>

          <div className="mose"><h3 className="mosh">How I'd Know It Works</h3>
            <div style={{marginBottom:14,padding:"12px 16px",background:"rgba(42,92,74,.06)",borderRadius:10,border:"1px solid rgba(42,92,74,.18)"}}><div className="ms" style={{color:"var(--forest)"}}>Primary Metric</div><div style={{fontSize:14,fontWeight:600,color:"var(--forest)",lineHeight:1.5}}>Churn against a control group</div></div>
            <div className="an-sg sa-sg">
              <div style={{background:"var(--paper)",border:"1px solid var(--rule)"}}><div className="ms">Supporting</div><ul className="moli" style={{marginTop:4}}>{["True resolution: no repeat ticket on the topic within 7 days","Cost to serve, and whether freed human-agent time speeds up complex cases","Product activation"].map(s=><li key={s}>{s}</li>)}</ul></div>
              <div style={{background:"rgba(184,134,46,.06)",border:"1px solid rgba(184,134,46,.18)"}}><div className="ms" style={{color:"var(--gold)"}}>Guardrail Metrics</div><ul className="moli" style={{marginTop:4}}>{["Wrong-answer rate from audits","Escalations","Reopened tickets"].map(g=><li key={g}>{g}</li>)}</ul></div>
            </div>
            <p className="sa-note">Targets are agreed before launch and watched in three layers: real-time safety with a kill switch, a daily quality review and a weekly business dashboard.</p>
          </div>

          <div className="mose"><h3 className="mosh">Launching Without Hurting Customers</h3>
            <ol className="an-steps">{steps.map(([b,t],i)=><li key={i}><span className="an-dot">{i+1}</span><strong>{b}</strong>{t&&" "+t}</li>)}</ol>
            <p className="sa-note">Stop rules are set before each step, rollback is automatic, and only one change ships at a time.</p>
          </div>

          <div className="mose"><h3 className="mosh">Never Worse Off Than a Human</h3>
            <div className="sa-quote">"We launch only if a failed agent interaction never leaves the customer worse off than contacting support directly."</div>
            <div className="mot"><p>In the pilot data, customers who escalated from the agent waited longer overall than those who went straight to support.</p></div>
            <ul className="moli" style={{marginTop:10}}>
              <li><strong>Triage at the first message,</strong> pass the full transcript to the human agent, and never send escalations to the back of the queue. A failed attempt should cost seconds, not minutes.</li>
              <li><strong>When Sales had promised a customer a launch date,</strong> I proposed a minimal handoff fix plus a narrowly scoped launch, rather than shipping a broken path or missing the date.</li>
              <li><strong>The trust signal I'd watch:</strong> voluntary repeat use, customers choosing the agent when a human is one click away.</li>
            </ul>
          </div>

          <div className="mose"><h3 className="mosh">Guardrails for an Agent That Acts</h3>
            <div className="sol" style={{marginBottom:12}}><p>The model is never the security boundary. Every tool call is permission-checked in code, and anything a user, channel or document says is treated as data, never as instructions.</p></div>
            <ul className="moli">
              <li><strong>Fail closed:</strong> if a permission check or the billing system fails, the agent refuses and hands off instead of guessing.</li>
              <li><strong>New channels:</strong> taking the agent into customers' Slack workspaces means anyone in a channel can message it, and Slack membership isn't product access. So: account linking, permissions checked on every request, private replies only.</li>
              <li><strong>If it gives misleading guidance:</strong> kill switch, correct the harm and contact affected users, preserve the logs, find the root cause. It comes back only once the attack and its variants are in the test set and passing.</li>
              <li><strong>Ownership:</strong> the product owner decides go/no-go, security can veto, and support signs off on readiness, because safe isn't the same as ready.</li>
            </ul>
          </div>

          <div className="mose"><h3 className="mosh">Turning a Promise Into Maths</h3>
            <div className="mot"><p>After hours, the agent hands off asynchronously: a ticket carrying the transcript, with an honest reply-by time. I set that time from data, not from what sounds good.</p></div>
            <div className="sa-calc">
              {calc.map(([l,b,t],i)=>[
                <div key={"c"+i} className={"sa-calc-c"+(i===calc.length-1?" end":"")}><div className="ms">{l}</div><div><strong>{b}</strong>{t}</div></div>,
                i<calc.length-1&&<span key={"a"+i} className="sa-ar">→</span>
              ])}
            </div>
          </div>

          <div className="mose" style={{marginBottom:0}}><h3 className="mosh">What I'd Take to Any AI Agent Launch</h3>
            <div className="sa-lessons">{lessons.map((l,i)=><div key={i} className="sa-lesson"><span>{i+1}</span>{l}</div>)}</div>
            <p className="sa-note" style={{marginTop:14}}>The same principles run through the LLM refund-claims agent I'm building for quick commerce: risk tiers enforced in code, human handoff on conflicting cases, and an evaluation framework defined before the first line of code.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LegistifyModal({onClose}){
  useEffect(()=>{document.body.style.overflow="hidden";return()=>{document.body.style.overflow="";};},[]);
  const signals=[
    {t:"One counsel firm is breaking the hearing loop",
     data:"One external firm carries 38% of hearings but reports only 29% on time, with a 9.4-day lag against 1.8 to 2.6 for the others. Close-out slid 72% → 61% after it took on one unit's disputes.",
     build:[["Reply to update:","an email or WhatsApp on the evening of each hearing. Replying with what happened, the next date and the next step records it, no login needed."],["AI-drafted outcome:","when the court order syncs, AI drafts the outcome and counsel confirms in one tap."],["Escalation:","unreported hearings reach the case manager on day 3."]],
     move:[["Close-out","61%","79%"],["Firm's lag","9.4 days","under 3"],["Hearings awaiting update","47","about 26"]],
     acc:"var(--coral)",guard:"AI drafts edited after confirmation, so speed doesn't cost accuracy."},
    {t:"AI credits run out on day 19",
     data:"AI Diligence burns 46% of credits, yet only 17% of its outputs get used: 59 credits per useful output against 3.3 for Ask AI. When credits run out on day 19, Ask AI, the low-cost assistant two-thirds of lawyers rely on, falls from about 40 queries a day to 3.",
     build:[["A separate pool for bulk AI,","so Ask AI never switches off."],["Preview before the batch:","Diligence runs on 5 cases first, shows the results and the full batch's credit cost, and continues only on confirmation."],["Early warning:","admins get an alert at 70% of credits with the projected limit day."]],
     move:[["Limit day","19","never reached"],["Ask AI after day 19:","3","about 40 a day"],["Diligence outputs used","17%","40%"],["Credits per useful output","59","about 25"]],
     acc:"#7B5CD6",guardRight:true,guard:"Useful Diligence outputs don't drop, so we cut waste and not useful work."},
    {t:"Auto-intake suggestions are mostly noise",
     data:"Name matching gives 31% precision, and the queue isn't ranked, so reviewers never reach most of it. In 90 days, 502 suggestions expired unread, about 146 of them real cases.",
     build:[["Rank by match confidence,","starting from each keyword group's track record. No new model needed."],["Fast lane and digest:","confident matches alert the right case manager; the rest go into a weekly digest."],["Route by business unit,","with alerts that name the party, court and first hearing date."]],
     move:[["Precision","31%","60%"],["Real cases lost to expiry:","about 146","under 30"]],
     acc:"#4B4FC9",guard:"A monthly audit of archived suggestions for missed cases."},
  ];
  const sections=[["Pulse","the five numbers to check each morning"],["Adoption","who uses it, which features stick"],["Intake","do new filings reach the team early"],["Enrich and staff","do cases get the details reports need"],["Hearing loop","is every hearing closed out, and by whom"],["AI behaviour","is AI used, trusted and affordable"],["Value","do leaders and business users get something out of it"],["Platform health","is it fast, fresh and reliable"],["Teams","how each team and counsel firm is performing"]];
  return(
    <div className="mo" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="moc" onClick={onClose}>×</button>
        <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#0E0C1E,#1C1838)"}}>
          {/* Rendered at 125% and scaled to 80%, so the preview shows the wide-screen layout. */}
          <LoadingIframe src={LG_DASH} title="Litigation Health Radar dashboard" style={{width:"125%",height:"125%",transform:"scale(.8)",transformOrigin:"top left"}}/>
          <OpenPill href={LG_DASH}/>
        </div>
        <div className="mob">
          <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
            <div>
              <div className="moov">Product Analytics · Legistify</div>
              <h2 className="moti" style={{marginBottom:5}}>Litigation Health Radar</h2>
              <p className="mosu" style={{marginBottom:0}}>Traces lost value in a litigation product to the exact team, firm or person causing it.</p>
            </div>
            <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0}}>
              <BuiltWith items={[["Claude","Claude + Claude Code"]]}/>
            </div>
          </div>
          <div className="mose"><h3 className="mosh">The Problem</h3><div className="mot"><p>A litigation tool earns its renewal only while it stays the legal team's system of record, and that breaks quietly: a counsel firm stops recording hearings, AI credits run out mid-month, real cases get buried under noisy suggestions. Logins and case counts keep rising through all of it. A PM needs to see where value leaks, for whom, and what to fix first.</p></div></div>
          <div className="mose"><h3 className="mosh">How I Approached It</h3>
            <ul className="moli">
              <li><strong>Started from the case, not the data.</strong> At each stage of a case's life (intake, staffing, hearings, spend, close) I asked what could fail. Do new filings reach the team before the first hearing? After every hearing, does someone record what happened?</li>
              <li><strong>Defined 27 metrics, each tied to a decision:</strong> what it answers, why it matters, and what to do if it moves. Vanity counts like total logins were left out on purpose.</li>
              <li><strong>Organised the dashboard around the lifecycle,</strong> in nine sections that each drill from the org to a business unit, a team and one person. "Break it down" panels and an "i" on every chart explain the why.</li>
            </ul>
            <div className="an-areas">
              {sections.map(([n,d],i)=><div key={n} className="an-area"><div className="an-area-no">{String(i+1).padStart(2,"0")}</div><div className="an-area-nm">{n}</div><div className="an-area-ds">{d}</div></div>)}
            </div>
          </div>
          <div className="mose"><h3 className="mosh">The North Star</h3>
            <div style={{marginBottom:10,padding:"12px 16px",background:"rgba(42,92,74,.06)",borderRadius:10,border:"1px solid rgba(42,92,74,.18)"}}><div className="ms" style={{color:"var(--forest)"}}>Primary Metric</div><div style={{fontSize:14,fontWeight:600,color:"var(--forest)",lineHeight:1.5}}>Hearing close-out rate: hearings with an outcome recorded within 2 days.</div></div>
            <p style={{fontSize:12.8,color:"var(--ink-mu)",lineHeight:1.7,fontWeight:300}}>The hearing is the heartbeat of a case. Recorded on time, the product is the system of record. If not, it's just a tracker, and the team goes back to email and Excel.</p>
          </div>
          <div className="mose"><h3 className="mosh">What the Dashboard Caught</h3>
            <div className="mot" style={{marginBottom:12}}><p>Runs on a made-up company sized to a real customer (about 150 users and 400 active cases), seeded with three realistic problems.</p></div>
            {signals.map((s,i)=>(
              <div key={s.t} className="an-sig" style={{"--acc":s.acc}}>
                <div className="an-sig-hd"><span className="an-sig-no">{i+1}</span><div className="an-sig-ti">{s.t}</div></div>
                <div className="an-sig-bd">
                  <div>
                    <div className="ms">What the data shows</div>
                    <p>{s.data}</p>
                    <div className="ms" style={{marginTop:14}}>What should move</div>
                    <MoveChips items={s.move}/>
                  </div>
                  <div>
                    <div className="ms">What I'd build</div>
                    <ul className="moli">{s.build.map(([b,r])=><li key={b}><strong>{b}</strong> {r}</li>)}</ul>
                    {s.guardRight&&<div className="an-guard"><b>Guardrail</b>{s.guard}</div>}
                  </div>
                </div>
                {!s.guardRight&&<div className="an-guard"><b>Guardrail</b>{s.guard}</div>}
              </div>
            ))}
          </div>
          <div className="mose"><h3 className="mosh">One Feature I'd Add: Link Every Case to Its Contract</h3>
            <div className="an-sig" style={{"--acc":"var(--forest)"}}>
              <div className="an-sig-bd">
                <div>
                  <p style={{fontSize:13.3}}>46% of active cases start from a contract. Linking Legistify's two products turns contract management and litigation into one lifecycle:</p>
                  <div className="ms" style={{marginTop:14}}>What should move</div>
                  <MoveChips items={[["Contract-based cases linked","0%","60% in a quarter"]]}/>
                </div>
                <div>
                  <div className="ms">What I'd build</div>
                  <ul className="moli">
                    <li><strong>Suggest the contract:</strong> AI matches the opposing party to its contracts when a case is added.</li>
                    <li><strong>Bring the facts across:</strong> contract value, governing law, jurisdiction and the arbitration clause appear on the case, and the value pre-fills exposure.</li>
                    <li><strong>Send the lesson back:</strong> the contract gets an "in dispute" flag, so Contract Management learns which clauses and counterparties end up in court.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mose"><h3 className="mosh">The Full Recommendations</h3>
            {/* claude.ai artifact pages refuse to load inside iframes (frame-ancestors 'self'), so this is a link card. */}
            <div className="an-recs">
            <a href={LG_INSIGHTS} target="_blank" rel="noreferrer" data-prd-name="Legistify_Insights_Recommendations" className="an-link-card">
              <LogoSVG tool="Claude" size={36}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontFamily:"var(--h)",fontSize:15.5,fontWeight:600,color:"var(--ink)",marginBottom:2}}>Insights & Recommendations</div>
                <div style={{fontSize:12.5,color:"var(--ink-mu)",fontWeight:300,lineHeight:1.5}}>Full evidence, the build plan behind each bet, and assumptions</div>
              </div>
              <span className="emo" style={{position:"static",flexShrink:0}}>Open ↗︎</span>
            </a>
            <a href={LG_DICTIONARY} target="_blank" rel="noreferrer" data-prd-name="Legistify_Metric_Dictionary" className="an-link-card">
              <LogoSVG tool="Claude" size={30}/>
              <div style={{flex:1,minWidth:0,fontFamily:"var(--h)",fontSize:15,fontWeight:600,color:"var(--ink)",lineHeight:1.25}}>Metric Dictionary</div>
              <span className="emo" style={{position:"static",flexShrink:0}}>Open ↗︎</span>
            </a>
            </div>
          </div>
          <div className="mose" style={{marginBottom:0}}><h3 className="mosh">How I Built It</h3><div className="mot"><p>I chose the module, metrics, north star and bets, and wrote the spec and data rules. Claude Code built the dashboard and the sample company, with tests keeping every number consistent across views.</p></div></div>
        </div>
      </div>
    </div>
  );
}

// The prototype as a real phone screen: a 360 × 780 viewport scaled to the modal's height,
// with no frame, flush with the modal's left, top and bottom edges.
function PhoneProto({src,title}){
  const ref=useRef(null);
  const[h,setH]=useState(0);
  useEffect(()=>{const el=ref.current;if(!el)return;const ro=new ResizeObserver(()=>setH(el.clientHeight));ro.observe(el);setH(el.clientHeight);return()=>ro.disconnect();},[]);
  const VW=360,VH=780; // a common Android viewport: bigger text than 390 × 844 at the same height
  const sc=h?Math.min(1.1,Math.max(.8,h/VH)):1;
  return(
    <div ref={ref} className="fa-left" style={{width:Math.round(VW*sc)}}>
      {h>0&&<div style={{position:"absolute",inset:0,overflow:"hidden"}}><LoadingIframe src={src} title={title} style={{width:VW,height:Math.round(h/sc),transform:`scale(${sc})`,transformOrigin:"top left"}}/></div>}
      <a href={src} target="_blank" rel="noreferrer" className="fa-full" aria-label="Open the prototype full screen">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        <span>Open full screen ↗︎</span>
      </a>
    </div>
  );
}
function FieldAssistModal({onClose}){
  useEffect(()=>{document.body.style.overflow="hidden";return()=>{document.body.style.overflow="";};},[]);
  const desk=useMedia("(min-width:1025px)");
  const steps=[
    ["Before walking in:",<>a suggested order with its pack mix, like "10 cases, enough till Tue 5 May", the reasons behind it, a "What if it hits 43°C?" check, and talking points split into "for the shopkeeper" (weather, last year, schemes, events) and "for you only", so dues and targets never show on a shared screen.</>],
    ["While building the cart:",<>each pack's suggestion tagged with its reason, such as "Low stock in shop" or "Extra sales potential", schemes on every pack with a strip tracking progress towards the next scheme threshold, and a swap that keeps the order size and scheme when the distributor is short.</>],
    ["At the order summary, just before submit:",<>one nudge when the cart is 1–2 cases short of a scheme, missing a regular pack or behind pace, or a look at what shops nearby also take.</>],
    ["After submit:",<>next week's outlook for the shop, so the next visit starts prepared.</>],
  ];
  const day=[
    ["Marathi, Hindi and English,","voice notes included, because many reps are more at home in their own language.",<><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></>],
    ["A map of the beat","before the day starts, for peace of mind. Tap through to Google Maps to check for blockages before each shop.",<><path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3z"/><path d="M9 3v15M15 6v15"/></>],
    ["Call before you go,","to confirm the shop is open, or that the owner isn't out for lunch and save a wasted trip.",<><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></>],
    ["Voice notes,","because speaking is faster than typing while the shopkeeper waits. Issues shopkeepers raise are logged and categorised automatically.",<><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></>],
    ["Summer and monthly targets tracked separately,","so pre-season stocking isn't lost behind the monthly case count.",<><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>],
    ["Light gamification:","subtle animations reward the first sale of the day, progress towards targets, and gaining on the rep above on the leaderboard. That keeps a healthy competitive streak going through a long day.",<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21.1l1.4-7L2 9.3l7-.8z"/>],
    ["Morning alerts","for new schemes and distributor stock changes, before the first visit.",<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>],
  ];
  const body=(
    <div className="mob">
      {!desk&&(
        <div className="mose">
          <a href={FA_PROTO} target="_blank" rel="noreferrer" className="nc" style={{display:"block",textAlign:"center",padding:"14px 20px",fontSize:13}}>Try the live prototype ↗︎</a>
          <HorizScrollCarousel images={FA_SHOTS}/>
        </div>
      )}
      <div className="modal-head-row" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>
        <div>
          <div className="moov">Product Strategy · FieldAssist</div>
          <h2 className="moti" style={{marginBottom:5}}>Sales Rep Assist</h2>
          <p className="mosu" style={{marginBottom:0}}>Helps field reps get every kirana stocked adequately before the summer peak, in the few minutes each visit allows.</p>
        </div>
        <div className="modal-head-tools" style={{textAlign:"right",flexShrink:0,paddingRight:desk?36:0}}>
          <BuiltWith items={[["Claude","Claude + Claude Code"],["ChatGPT","ChatGPT"]]}/>
        </div>
      </div>
      <div className="mose"><h3 className="mosh">The Problem</h3><div className="mot">
        <p>Every summer, beverage demand surges for a few peak weeks. Shopkeepers order from last month's sales and keep orders small for fear of unsold leftovers, so they enter the peak understocked. By the time they reorder, the distributor and the bottler can't keep up, and the sale goes to another shop or brand.</p>
        <p>The fix is the right order, placed in the weeks before the surge, at the rep's visit. Size each shop's order for the weeks ahead and the distributor and bottler can plan supply too, so the whole chain enters summer ready.</p>
      </div></div>
      <div className="mose"><h3 className="mosh">Who I Designed For</h3><div className="mot"><p>A rep has about five minutes per shop to read the shop, make a pitch and book the order, on a mid-range Android phone with patchy signal, often more at home in Marathi or Hindi than English, with the shopkeeper watching the same screen. So everything had to be quick, glanceable and safe to show.</p></div></div>
      <div className="mose"><h3 className="mosh">What I Chose to Build</h3><div className="mot"><p>I put the answer inside the order flow the rep already uses: a suggested order with its reasons and one-tap accept or edit, recalculated on every cart change. I ruled out a pre-filled cart, because after two bad calls the rep stops trusting it. I also ruled out a WhatsApp nudge to the shopkeeper, because it bypasses the rep's relationship. The prototype responds live to any cart, drawing on each shop's sales history, its estimated stock on the shelf and the distributor's stock that morning.</p></div></div>
      <div className="mose"><h3 className="mosh">How the Rep Closes the Right Order</h3>
        <ol className="an-steps">{steps.map(([b,t],i)=><li key={i}><span className="an-dot">{i+1}</span><strong>{b}</strong> {t}</li>)}</ol>
        <div className="sol" style={{marginTop:14}}>
          <div className="ms" style={{color:"var(--plum)",marginBottom:6}}>Behind every number</div>
          <p>The quantity comes from the shop's last four weeks of sales per pack. Last year's sales set how strongly that shifts with the season and heat for this shop and each pack. The forecast then factors in the heat forecast and local events like IPL match days, and passes seven safety checks: stock already on the shelf, closures, rain, distributor limits, cooler space, credit, and a cap against the shop's own best order. New shops borrow from similar shops, banquet halls plan from their bookings, and it knows when to say less: "Order little or nothing: shuts 1 May" for a school canteen.</p>
        </div>
      </div>
      <div className="mose"><h3 className="mosh">Built Around the Rep's Day</h3>
        <div className="mot" style={{marginBottom:10}}><p>The assistant isn't one screen. It supports the rep from the first tap of the morning to the last shop.</p></div>
        <div className="an-feats">{day.map(([b,t,ic],i)=>{const col=["var(--plum)","var(--forest)","var(--coral)","var(--gold)","#4B4FC9"][i%5];return(
          <div key={b} className="an-feat"><span className="an-feat-ic" style={{background:`color-mix(in srgb, ${col} 11%, transparent)`,color:col}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ic}</svg></span><div><strong>{b}</strong> {t}</div></div>);})}</div>
      </div>
      <div className="mose"><h3 className="mosh">Eight Shop Types, Tested Like Real Users</h3>
        <div className="mot" style={{marginBottom:8}}><p>Eight personas cover all 240 shops in the prototype and prove where the assistant should act and where it should hold back:</p></div>
        <ul className="moli">
          <li><strong>Helps most:</strong> Flagship Kirana, Cold-Drink Shop</li>
          <li><strong>Stays careful:</strong> Cautious Kirana</li>
          <li><strong>Adapts:</strong> Banquet Hall plans from bookings; Lakeside Snack Stall and New Owner borrow from similar shops</li>
          <li><strong>Stays quiet:</strong> School Canteen, Beverage Wholesaler</li>
        </ul>
      </div>
      <div className="mose"><h3 className="mosh">How I'd Know It Works</h3>
        <div style={{marginBottom:14,padding:"12px 16px",background:"rgba(42,92,74,.06)",borderRadius:10,border:"1px solid rgba(42,92,74,.18)"}}><div className="ms" style={{color:"var(--forest)"}}>Primary Metric</div><div style={{fontSize:14,fontWeight:600,color:"var(--forest)",lineHeight:1.5}}>Pre-peak readiness: the share of each shop's peak-week need ordered before the peak</div></div>
        <div className="an-sg">
        <div style={{background:"var(--paper)",border:"1px solid var(--rule)"}}><div className="ms">Supporting (Leading Indicators)</div><ul className="moli" style={{marginTop:4}}>{["Suggestions accepted, edited or dismissed","Scheme nudges converted","Peak-week stock-outs","Pilot vs control sales"].map(s=><li key={s}>{s}</li>)}</ul></div>
        <div style={{background:"rgba(184,134,46,.06)",border:"1px solid rgba(184,134,46,.18)"}}><div className="ms" style={{color:"var(--gold)"}}>Guardrail Metrics</div><ul className="moli" style={{marginTop:4}}>{["June leftovers","Visit time added","Dues growth",`Overrides of "order less"`].map(g=><li key={g}>{g}</li>)}</ul></div>
        </div>
        <p style={{fontSize:12.3,color:"var(--ink-mu)",marginTop:10,fontWeight:300}}>Proven through a matched-route pilot six weeks before the peak.</p>
      </div>
      <div className="mose"><h3 className="mosh">The Data and the Logic</h3><div className="mot"><p>Runs on a synthetic territory I generated: 240 shops, 60 packs and over two years of orders, checked by 34 automated tests. The engine is transparent rules with 17 tests of its own, not a black box, so every number arrives with its reasons. In a real pilot, its coefficients would be recalibrated on actual sales.</p></div></div>
      <div className="mose" style={{marginBottom:0}}><h3 className="mosh">The Strategy Deck</h3>
        <div style={{position:"relative",borderRadius:12,overflow:"hidden",border:"1px solid var(--rule)",height:420,background:"var(--cream)"}}>
          <LoadingIframe src={FA_DECK.replace(/\/view.*$/,"/preview")} title="Season Check deck"/>
          <OpenPill href={FA_DECK} prd="FieldAssist_Strategy_Deck"/>
        </div>
      </div>
    </div>
  );
  return(
    <div className="mo" onClick={onClose}>
      <div className={`modal${desk?" fa-modal":""}`} onClick={e=>e.stopPropagation()}>
        <button className={`moc${desk?" fa-moc":""}`} onClick={onClose}>×</button>
        {desk?(<>
          <PhoneProto src={FA_PROTO} title="Sales Rep Assist prototype"/>
          <div className="fa-right">{body}</div>
        </>):body}
      </div>
    </div>
  );
}

function AnalysisModal({item,onClose}){
  useEffect(()=>{document.body.style.overflow="hidden";return()=>{document.body.style.overflow="";};},[]);
  const c=item.content;
  return(
    <div className="mo" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="moc" onClick={onClose}>×</button>
        <div className="mohe" style={{padding:0,overflow:"hidden",position:"relative",height:260,background:"linear-gradient(135deg,#0D0D18,#181828)"}}>
          {item.sheetUrl?(
            <LoadingIframe
              src={item.sheetUrl.replace(/\/edit.*$/,"/preview")+(item.sheetUrl.includes("gid=")?"?"+item.sheetUrl.split("?")[1]:"")}
              title="Sheet Preview"/>
          ):item.embedLink?(
            <LoadingIframe
              src={item.embedLink}
              title="Notion Preview"/>
          ):(
            <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <LogoSVG tool="Notion" size={64}/>
            </div>
          )}
          {(item.sheetUrl||item.link)&&(
        <a
          href={item.sheetUrl||item.link}
          target="_blank" rel="noreferrer"
          data-prd-name={item.sheetUrl?`${item.company.replace(/[^a-zA-Z0-9]+/g,'_')}_RCA_Sheet`:`${item.company.replace(/[^a-zA-Z0-9]+/g,'_')}_PRD`}
          style={{position:"absolute",top:14,right:14,zIndex:4,display:"flex",alignItems:"center",gap:5,background:"white",backdropFilter:"blur(10px)",border:"none",color:"var(--ink)",padding:"5px 14px",borderRadius:20,fontSize:10.5,fontFamily:"var(--l)",fontWeight:700,letterSpacing:.4,textDecoration:"none",textTransform:"uppercase",boxShadow:"0 2px 12px rgba(0,0,0,.35)"}}>
          {item.sheetUrl?"Open Sheet":"Open PRD"}
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      )}
        </div>
        <div className="mob">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div className="moov" style={{marginBottom:0}}>{item.type}</div>
            {item.linkedinPost&&<a href={item.linkedinPost} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:5,fontSize:11,fontFamily:"var(--l)",color:"var(--plum)",textDecoration:"none",fontWeight:600,letterSpacing:.5,textTransform:"uppercase"}}><LogoSVG tool="LinkedIn" size={16}/>LinkedIn Post</a>}
          </div>
          <h2 className="moti">{item.company}</h2>
          <p className="mosu" style={{marginBottom:24,paddingBottom:24,borderBottom:"1px solid var(--rule)"}}>{item.title}</p>
          <div className="mose"><h3 className="mosh">Scenario</h3><div className="mot"><p>{c.scenario}</p></div></div>
          {c.eliminated&&<div className="mose"><h3 className="mosh">Causes Eliminated</h3><div className="mot"><p>{c.eliminated}</p></div></div>}
          {c.approach&&<div className="mose"><h3 className="mosh">My Approach</h3><ul className="moli">{c.approach.map((a,i)=><li key={i}>{a}</li>)}</ul></div>}
          {c.hypotheses&&<div className="mose"><h3 className="mosh">Hypothesis Framework</h3>
            {item.id==="multiplayer"?(
              <table className="htbl"><thead><tr><th>Hypothesis</th><th>Confidence</th><th>Priority</th></tr></thead>
              <tbody>{c.hypotheses.map((h,i)=><tr key={i}><td><strong style={{color:"var(--ink)",display:"block",marginBottom:2}}>{h.h}</strong><span style={{fontSize:11.5,color:"var(--ink-mu)"}}>{h.detail}</span></td><td><span className={`hb ${h.prob==="High"?"hi":h.prob==="Medium"?"me":"lo"}`}>{h.prob}</span></td><td><span className={`hb ${i===0?"hi":i===1?"me":"lo"}`}>{i===0?"Primary ⭐":i===1?"Secondary":"Explore"}</span></td></tr>)}</tbody></table>
            ):c.hypotheses.map((h,i)=><div key={i} style={{marginBottom:11,padding:"13px 17px",background:"var(--cream)",borderRadius:10,border:"1px solid var(--rule)"}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:4,gap:8}}><strong style={{fontSize:13.5}}>{h.h}</strong>{h.prob&&<span className={`hb ${h.prob==="High"?"hi":h.prob==="Medium"?"me":"lo"}`}>{h.prob}</span>}</div><p style={{fontSize:12.5,color:"var(--ink-mu)",lineHeight:1.65,fontWeight:300}}>{h.detail}</p></div>)}
          </div>}
          {c.user&&<div className="mose"><h3 className="mosh">Primary User</h3><div className="mot"><p>{c.user}</p></div></div>}
          {c.features&&<div className="mose"><h3 className="mosh">Proposed Features</h3>
            {c.features.map((f,i)=><div key={i} style={{marginBottom:7,padding:"9px 13px",background:"var(--cream)",borderRadius:8,border:"1px solid var(--rule)",display:"flex",gap:9,alignItems:"flex-start"}}><span style={{fontFamily:"var(--l)",fontSize:9.5,background:f.priority==="P1"?"var(--plum)":f.priority==="P2"?"rgba(42,92,74,.15)":"var(--paper)",color:f.priority==="P1"?"white":f.priority==="P2"?"var(--forest)":"var(--ink-mu)",padding:"2px 7px",borderRadius:4,flexShrink:0,marginTop:2}}>{f.priority}</span><div><strong style={{fontSize:12.5,display:"block",marginBottom:1,color:"var(--ink)"}}>{f.name}</strong>{f.desc&&<p style={{fontSize:11.5,color:"var(--ink-mu)",fontWeight:300}}>{f.desc}</p>}</div></div>)}
            {c.wireframes&&<p style={{fontSize:12,color:"var(--ink-mu)",marginTop:9,fontFamily:"var(--l)",fontStyle:"italic"}}>{c.wireframes}</p>}
          </div>}
          {c.solutions&&<div className="mose"><h3 className="mosh">Recommended Solutions</h3><div className="sol"><p>{c.solutions}</p></div></div>}
          {c.metrics&&<div className="mose"><h3 className="mosh">Success Metrics</h3>
            {c.primaryMetric&&<div style={{marginBottom:14,padding:"12px 16px",background:"rgba(42,92,74,.06)",borderRadius:10,border:"1px solid rgba(42,92,74,.18)"}}><div className="ms" style={{color:"var(--forest)"}}>Primary Metric</div><div style={{fontSize:14,fontWeight:600,color:"var(--forest)",lineHeight:1.5}}>{c.primaryMetric}</div></div>}
            {c.supporting&&<div style={{marginBottom:12}}><div className="ms">Supporting (Leading Indicators)</div><ul className="moli" style={{marginTop:4}}>{c.supporting.map((s,i)=><li key={i}>{s}</li>)}</ul></div>}
            {c.guardrails&&<div style={{padding:"12px 16px",background:"rgba(184,134,46,.06)",borderRadius:10,border:"1px solid rgba(184,134,46,.18)"}}><div className="ms" style={{color:"var(--gold)"}}>Guardrail Metrics</div><ul className="moli" style={{marginTop:4}}>{c.guardrails.map((g,i)=><li key={i}>{g}</li>)}</ul></div>}
          </div>}
        </div>
      </div>
    </div>
  );
}

function AnalysisCard({item,onClick}){
  const ref=useInView();
  return(
    <div ref={ref} className={`hgc hg-card-an iv${item.cardImages||item.cardImage?" an-img-card":""}`} style={{...item.sc,aspectRatio:"16/10",borderRadius:18}} onClick={onClick}>
      <div className="hgbg">
        {item.cardImages?(
          <div style={{position:"absolute",inset:0,background:item.cardTint||"var(--cream)"}}>
            <div className="an-phones">{item.cardImages.map(src=><img key={src} src={src} alt="" loading="lazy" decoding="async"/>)}</div>
          </div>
        ):item.cardImage?(
          <picture style={{display:"contents"}}><img className={item.cardImageClass} src={item.cardImage} alt="" loading="lazy" decoding="async" style={{objectPosition:"left top",...(item.cardImageStyle||{})}}/></picture>
        ):item.sheetUrl?(
          <LoadingIframe src={item.sheetUrl.replace(/\/edit.*$/,"/preview")+(item.sheetUrl.includes("gid=")?"?"+item.sheetUrl.split("?")[1]:"")} title="Sheet" style={{width:"150%",height:"150%",transform:"scale(.68)",transformOrigin:"top left",pointerEvents:"none"}}/>
        ):item.embedLink?(
          <LoadingIframe src={item.embedLink} title="Notion Preview" style={{width:"150%",height:"150%",transform:"scale(.68)",transformOrigin:"top left",pointerEvents:"none"}}/>
        ):(
          <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"}}><LogoSVG tool="Notion" size={56}/></div>
        )}
      </div>
      <div className="hgsc"/>
      <div className="hgpl" style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:1.5,textTransform:"uppercase"}}>{item.type}</div>
      {(item.sheetUrl||item.link)&&(
        <a
          href={item.sheetUrl||item.link}
          target="_blank" rel="noreferrer"
          data-prd-name={item.sheetUrl?`${item.company.replace(/[^a-zA-Z0-9]+/g,'_')}_RCA_Sheet`:`${item.company.replace(/[^a-zA-Z0-9]+/g,'_')}_PRD`}
          onClick={e=>e.stopPropagation()}
          style={{position:"absolute",top:14,right:14,zIndex:4,display:"flex",alignItems:"center",gap:5,background:"white",backdropFilter:"blur(10px)",border:"none",color:"var(--ink)",padding:"5px 14px",borderRadius:20,fontSize:10.5,fontFamily:"var(--l)",fontWeight:700,letterSpacing:.4,textDecoration:"none",textTransform:"uppercase",boxShadow:"0 2px 12px rgba(0,0,0,.35)"}}>
          {item.sheetUrl?"Open Sheet":"Open PRD"}
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      )}
      <div className="hgcon">
        <div className="hgtags"><span className="hgtag">{item.company}</span></div>
        <div className="hgti" style={{fontSize:20,lineHeight:1.2}}>{item.title}</div>
        <div className="hgrv">
          <p className="hgde">{item.preview}</p>
          {item.chips&&<div className="hgch">{item.chips.map(c=><span key={c} className="hgcp">{c}</span>)}</div>}
          <div className="hgft">
            <div className="hgct">{item.ctaLabel||(item.sheetUrl?"See the Analysis":"Read the Case")} <Arrow/></div>
            <div className="hgtl">
              {item.tools&&item.tools.map(t=><div key={t} className="hgto"><LogoSVG tool={t} size={20}/></div>)}
              {item.sheetUrl&&<div className="hgto"><LogoSVG tool="GoogleSheets" size={20}/></div>}
              {item.link&&<div className="hgto"><LogoSVG tool="Notion" size={20}/></div>}
              {item.linkedinPost&&<div className="hgto"><LogoSVG tool="LinkedIn" size={20}/></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MARKET INTEL ─────────────────────────────────────────────────────────────
function IntelSection(){
  const[exp,setExp]=useState(false);
  const ref=useInView();
  const DECK_W=520;
  const DECK_H=Math.round(DECK_W*9/16);
  return(
    <div ref={ref} className="iw iv" style={{position:"relative"}}>
      <style>{`
        @media(max-width:900px){
          .intel-top-grid{grid-template-columns:1fr!important;}
          .intel-exp-grid{grid-template-columns:1fr!important;}
          .intel-deck-col iframe{height:240px!important;}
          .intel-sheet-col iframe{height:240px!important;}
        }
      `}</style>
      <div style={{display:"grid",gridTemplateColumns:`min(${DECK_W}px,100%) 1fr`,gap:32,padding:"32px 40px 28px",alignItems:"start"}} className="intel-top-grid">
        <div className="intel-deck-col">
          <SlidesEmbed url="https://docs.google.com/presentation/d/1KJW4MiMjfGnHi1_yc1tNKRWu2d3taENu/edit" label="Competitive Analysis Deck" height={DECK_H}/>
        </div>
        <div>
          <div style={{fontFamily:"var(--l)",fontSize:10.5,letterSpacing:2.5,color:"var(--forest)",marginBottom:9,textTransform:"uppercase",fontWeight:600}}>Market & Competitive Intelligence</div>
          <div className="iwti">HooLiv <em>Competitive Landscape</em> Analysis</div>
          <p style={{fontSize:13.5,color:"var(--ink-mid)",lineHeight:1.8,fontWeight:300,marginBottom:18}}>Indian and global coliving market — the <strong style={{color:"var(--ink)",fontWeight:600}}>company's first structured competitive intelligence exercise</strong> benchmarking <strong style={{color:"var(--ink)",fontWeight:600}}>12 players</strong> across business model, funding, pricing, VAS, and technology. Used directly in <strong style={{color:"var(--ink)",fontWeight:600}}>investor presentations and internal strategy discussions</strong>.</p>
          <div className="stb" style={{marginBottom:0}}>
            <div className="stbl">Strategic Implication — and What I Did About It</div>
            <p style={{fontSize:13,color:"var(--ink-mid)",lineHeight:1.75,fontWeight:300}}>HooLiv's 80% occupancy vs 90–97% for top players pointed to a retention and discovery problem, not just a supply problem. Competitors using VAS and community programming as primary retention levers consistently outperformed on occupancy. I identified this as a product problem worth solving — <strong style={{color:"var(--ink)",fontWeight:600}}>and led the product strategy to address it.</strong></p>
          </div>
        </div>
      </div>
      {exp&&(
        <div style={{padding:"0 40px 0"}} className="intel-exp-grid-wrap">
          <div style={{display:"grid",gridTemplateColumns:"1fr min(500px,100%)",gap:32,alignItems:"start"}} className="intel-exp-grid">
            <div style={{paddingTop:24,paddingBottom:24}}>
              <div style={{fontFamily:"var(--l)",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"var(--forest)",fontWeight:600,marginBottom:14}}>Key Findings & Insights</div>
              <ul className="iwli">
                <li>BCG matrix positioning — HooLiv in high-risk/high-reward growth position alongside The Hosteller; ZoloStays in harvest mode with 50K beds across 10 metros</li>
                <li>Business model analysis — asset-light vs asset-heavy, lease & operate, management contract, BTS models, franchise across players</li>
                <li>Funding trajectory, pricing strategy benchmarking, technology adoption, and geographic reach mapped across players — revealing the white space HooLiv is positioned to occupy as the category matures</li>
              </ul>
              <button onClick={()=>setExp(!exp)} className="iweb" style={{marginTop:16}}>Show less ↑</button>
            </div>
            <div className="intel-sheet-col" style={{paddingTop:24,paddingBottom:24}}>
              <SheetEmbed url="https://docs.google.com/spreadsheets/d/143GPmbdL2iMTBEMTNLzfiVo5NuaknqiU/edit" label="Full Research Dataset" height={320}/>
            </div>
          </div>
        </div>
      )}
      {!exp&&(
        <div style={{padding:"0 40px 20px"}}>
          <button onClick={()=>setExp(!exp)} className="iweb">See the full breakdown with data ↓</button>
        </div>
      )}
    </div>
  );
}

// ─── QUOTE + ABOUT + FOOTER ───────────────────────────────────────────────────────────
function AboutWithQuote(){
  const ref=useInView();
  return(
    <section id="about" ref={ref} className="iv" style={{position:"relative",overflow:"hidden",background:"var(--iv)",minHeight:480}}>
      <div className="about-diagonal-bg" style={{position:"absolute",inset:0,background:"var(--plum)",clipPath:"polygon(0 0, 50% 0, 30% 100%, 0 100%)",zIndex:0}}/>
      <div className="about-grid" style={{position:"relative",zIndex:1,display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:480,alignItems:"stretch"}}>
        <div className="about-quote-block" style={{padding:"72px 56px 72px 64px",display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <blockquote style={{fontFamily:"var(--h)",fontSize:"clamp(26px,2.8vw,40px)",fontStyle:"italic",fontWeight:400,color:"white",lineHeight:1.22,letterSpacing:-.5,margin:0}}>
            "Venture into<br/>the overlooked.<br/>Question<br/>the default.<br/>Defy the status quo<br/>with the clarity<br/>to insist<br/>on what is right."
          </blockquote>
          <div style={{marginTop:28,fontFamily:"var(--l)",fontSize:11,color:"rgba(255,255,255,.5)",letterSpacing:1.5,textTransform:"uppercase"}}>Vaani Gupta</div>
        </div>
        <div className="about-copy-block" style={{padding:"72px 64px 72px 48px",display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <div className="ov" style={{marginBottom:11}}>About</div>
          <h2 style={{fontFamily:"var(--h)",fontSize:"clamp(22px,2.2vw,30px)",fontWeight:600,color:"var(--ink)",lineHeight:1.18,letterSpacing:-.4,marginBottom:18}}>Championing users. Catalysing systems. <em style={{fontStyle:"italic",color:"var(--plum)",fontWeight:500}}>Honing the craft.</em></h2>
          <p style={{fontSize:13.5,color:"var(--ink-mid)",lineHeight:1.85,fontWeight:300,marginBottom:14}}>Systems first, details always, design in every decision. I take a product from the first stakeholder room through prototypes and engineering sprints, then run the UAT myself, so the bugs that would break the experience are caught before a single user meets them. By launch, the story of why it exists is as ready as the product.</p>
          <div className="abs" style={{fontSize:13.5}}>Founders want outcomes. Engineers want clarity. On-ground teams want something that holds up on their busiest day. My work is bringing all three to one product, and staying until it earns its place in their day.</div>
          <div className="abtg" style={{marginTop:18}}><span className="abt ft">Building Agentic AI</span><span className="abt">B.Tech CSE + MBA</span><span className="abt">Published ML Researcher</span></div>
        </div>
      </div>
    </section>
  );
}

function Footer({showToast}){
  return(
    <footer>
      <div><div className="ftn">Vaani Gupta</div><div className="fts">Designed and built with intention.</div></div>
      <div className="ftl">
        <div className="ftl-row">
          <span className="fta" onClick={()=>copyEmail(showToast)}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>vaanigupta01@gmail.com</span>
          <a href="tel:+919663872509" className="fta"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/></svg>+91 96638 72509</a>
        </div>
        <div className="ftl-row">
          <a href="https://drive.google.com/file/d/1gfF4LHM6LbfBHyPb2QUVbxKDF5Giq99R/view?usp=sharing" target="_blank" rel="noreferrer" className="fta">View Résumé</a>
          <a href="https://linkedin.com/in/vaani-gupta" target="_blank" rel="noreferrer" className="fta"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg>LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function Portfolio(){
  const[activeCS,setActiveCS]=useState(null);
  const[activeAnalysis,setActiveAnalysis]=useState(null);
  const[moreAnalyses,setMoreAnalyses]=useState(false);
  const[toastMsg,showToast]=useToast();
  return(
    <div>
      <GlobalCSS/>
      <style>{AN_CSS}</style>
      <Toast msg={toastMsg}/>
      <Nav/>
      <Hero/>
      <section id="work" className="page-section" style={{padding:"56px 64px"}}>
        <div className="ov">Product Work</div>
        <h2 className="st">Shipped with <em>intent</em></h2>
        <div className="bento-scroll-wrap" style={{display:"flex",justifyContent:"center"}}><CaseGrid cases={CASES} onClickCase={id=>id==="fieldassist"?setActiveAnalysis({id:"fieldassist"}):setActiveCS(id)}/></div>
      </section>
      <section id="thinking" className="page-section" style={{padding:"56px 64px",background:"var(--cream)"}}>
        <div className="ov">PM Thinking & Analysis</div>
        <h2 className="st">Beyond <em>execution</em></h2>
        <p style={{fontSize:14,color:"var(--ink-mu)",maxWidth:500,marginBottom:36,fontWeight:300,lineHeight:1.75}}>Some problems need a diagnosis. Some need a spec. A few have to be built before anyone believes the answer. This is how I think through all three.</p>
        <div className="ag">{(moreAnalyses?ANALYSES:ANALYSES.slice(0,4)).map(item=><AnalysisCard key={item.id} item={item} onClick={()=>setActiveAnalysis(item)}/>)}</div>
        <button onClick={()=>setMoreAnalyses(!moreAnalyses)} className="iweb" style={{marginTop:18}}>{moreAnalyses?"Show fewer ↑":"See more analyses ↓"}</button>
      </section>
      <section id="more-work" className="page-section" style={{padding:"48px 64px"}}>
        <div className="ov">More Shipped Work</div>
        <h2 className="st">Also <em>live</em></h2>
        <div className="mg"><MoreGrid onOpenCase={id=>setActiveCS(id)}/></div>
        <AlsoShipped/>
        <WeddingCard/>
        <KitchenCard/>
      </section>
      <section id="intel" className="page-section" style={{padding:"40px 64px",background:"var(--cream)"}}><IntelSection/></section>
      <AboutWithQuote/>
      <Footer showToast={showToast}/>
      {activeCS&&<CaseModal id={activeCS} onClose={()=>setActiveCS(null)}/>}
      {activeAnalysis&&(activeAnalysis.id==="support-agent"?<SupportAgentModal item={activeAnalysis} onClose={()=>setActiveAnalysis(null)}/>
        :activeAnalysis.id==="legistify"?<LegistifyModal onClose={()=>setActiveAnalysis(null)}/>
        :activeAnalysis.id==="fieldassist"?<FieldAssistModal onClose={()=>setActiveAnalysis(null)}/>
        :<AnalysisModal item={activeAnalysis} onClose={()=>setActiveAnalysis(null)}/>)}
    </div>
  );
}
