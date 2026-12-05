import React, { useEffect, useRef, useState } from "react";
import {createRoot} from "react-dom/client";
import Logo from "./Logo";
import {education,profile,skills} from "./base";
import {chapters} from "./work";
import "./screen.css";
import "./revision.css";
import "./cinematic.css";

function Words({text}) {
  return text.split(/\s+/).map((word,i)=><React.Fragment key={i}><span className="word" style={{"--delay":(i*.07)+"s"}}>{word}</span>{" "}</React.Fragment>);
}

function PortraitFrame({src}) {
  return <figure className="portrait-frame"><img src={src} alt="Muhammad Abdullah Zakir" loading="lazy"/></figure>;
}

function NameReveal() {
  let letters=0;
  return <h1 aria-label="Muhammad Abdullah Zakir">{["MUHAMMAD","ABDULLAH","ZAKIR."].map((word,i)=><span className={"name-line line-"+i} aria-hidden="true" key={word}>{Array.from(word,c=><b key={letters} style={{"--delay":(letters++*.225)+"s"}}>{c}</b>)}</span>)}</h1>;
}

function External({href,children}) {
  return <a className="out" href={href} target="_blank" rel="noreferrer">{children}</a>;
}
function Modal({title,close,children,kind,origin}) {
  const ref=useRef(null);
  const zoom=useRef(null);
  function finish(){
    if(!zoom.current){close();return;}
    zoom.current.reverse();
    zoom.current.finished.then(close,close);
    zoom.current=null;
  }
  useEffect(()=>{
    const dialog=ref.current;
    dialog.showModal();
    if(origin && document.documentElement.dataset.motion==="on"){
      const from=origin.getBoundingClientRect(), to=dialog.getBoundingClientRect();
      const x=from.x+from.width/2-to.x-to.width/2;
      const y=from.y+from.height/2-to.y-to.height/2;
      zoom.current=dialog.animate([{transform:`translate(${x}px,${y}px) scale(${from.width/to.width})`,opacity:.4},{transform:"none",opacity:1}],{duration:280,easing:"ease-in-out",fill:"both"});
    }
    document.body.classList.add("locked");
    return ()=>{dialog.close(); document.body.classList.remove("locked");};
  },[]);
  return <dialog className={kind} ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();finish();}}>
    <button className="cross" aria-label={"Close "+title} onClick={finish} autoFocus>×</button>{children}
  </dialog>;
}
function Intro({close}) {
  return <Modal title="Introduction" close={close} kind="intro">
    <div className="intro-land"/><div className="intro-moon" aria-hidden="true"/><img className="intro-person" src="./media/standing.webp" alt="Muhammad Abdullah Zakir in a black suit"/>
    <div className="intro-copy"><span className="monogram">MAZ · PORTFOLIO</span><h2>Muhammad<br/><i>Abdullah</i><br/>Zakir.</h2>
      <p className="intro-status">Bachelor of Computer Science</p><p className="intro-description"><Words text="I turn order data into sales reports, study how machine learning models make predictions, and build tools that help developers deploy their first application."/></p><button className="pill" onClick={close}>Enter portfolio</button></div>
  </Modal>;
}
function WorkVisual({chapter:c}) {
  if(c.id==="web") return <figure className="store-shot"><img src="./media/store-desktop.webp" alt="Malik Store homepage with its navigation, welcome banner and contact form" loading="lazy"/><figcaption>Malik Store · desktop homepage</figcaption></figure>;
  if(c.bars) return <figure className="bars"><figcaption>{c.chart}</figcaption>{c.bars.map(([label,n])=><div key={label}><label>{label} <b>{n.toLocaleString("en-US")}</b></label><span style={{width:(100*n/c.bars[0][1])+"%"}}/></div>)}</figure>;
  if(c.figure) return <figure><img className="plot" src={"./media/"+c.figure} alt={c.figureAlt||"Price distribution of Audi A3 listings from the exploration notebook"} loading="lazy"/><figcaption>{c.caption||"Original notebook output"}</figcaption></figure>;
  if(c.metric) return <div className="metric"><strong>{c.metric[0]}</strong><span>{c.metric[1]}</span></div>;
  if(c.steps) return <ol className="flow">{c.steps.map(s=><li key={s}>{s}</li>)}</ol>;
  if(c.snake) return <div className="snake-grid" role="img" aria-label="Illustration of a snake moving toward food on a grid">{Array.from({length:96},(_,i)=><i key={i} className={[49,50,51,39,27,28,29,30,42,54,55,56].includes(i)?"lit":i===33?"food":""}/>)}</div>;
  return null;
}
function Work({chapter:c}) {
  const [notes,setNotes]=useState(null);
  const internship=c.group.includes("Internship");
  const art={cleaning:"analytics",passengers:"ml",snake:"retro-handset"}[c.id];
  return <section className={"scene work"+(internship?" internship":"")} id={c.id}><div className="work-head">{internship?<><h2>{c.group}</h2><p className="chapter-name">{c.name}</p></>:<><p className="label">{c.group}</p><h2>{c.snake?"Snake ’3310":c.name}</h2></>}<WorkVisual chapter={c}/></div>
    <div className="entries">{art&&<img className="editorial" src={"./media/"+art+".webp"} alt="" loading="lazy"/>}{c.snake&&<p className="game-intro">I grew up knowing Snake as a few dark pixels on a Nokia screen. Recreating that feeling meant getting one decision right: how much time should a player have to choose the next turn?</p>}{c.id==="pipeline"&&<p className="project-dates">October 2026 · Started<br/>January 2027 · Target completion</p>}{c.entries.map(e=><article key={e.title}><h3>{e.title}</h3><p><Words text={e.summary}/></p><div className="links"><button className="out" onClick={()=>setNotes(e)}>Project notes</button>{e.repo&&<External href={e.repo}>View repository</External>}</div></article>)}</div>
    {notes&&<Modal kind="notes" title={notes.title} close={()=>setNotes(null)}><p className="label">{c.group}</p><h2>{notes.title}</h2><p>{notes.body}</p><p>{notes.detail}</p>{notes.repo&&<External href={notes.repo}>View repository</External>}</Modal>}</section>;
}
function App(){
  const certificateThumb=useRef(null);
  const [panel,setPanel]=useState("intro");
  const [filter,setFilter]=useState("");
  const [copy,setCopy]=useState("");
  const [moving,setMoving]=useState(()=>!matchMedia("(prefers-reduced-motion: reduce)").matches);
  const close=()=>setPanel("");
  function visit(id){close(); requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());}
  useEffect(()=>{
    const root=document.documentElement;
    root.dataset.motion=moving?"on":"off";
    let frame=0;
    function draw(){frame=0;const end=document.getElementById("cleaning").offsetTop;
      root.style.setProperty("--sky",Math.min(1,Math.max(0,(end-scrollY)/innerHeight)).toFixed(3));
      root.style.setProperty("--zoom",moving?1+0.06*Math.min(1,scrollY/innerHeight):1);
      root.style.setProperty("--progress",scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
    }
    function queue(){if(!frame)frame=requestAnimationFrame(draw);}
    draw();addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);
    const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting)x.target.classList.add("seen");}),{threshold:0.08});
    document.querySelectorAll(".scene").forEach(el=>observer.observe(el));
    return ()=>{cancelAnimationFrame(frame);removeEventListener("scroll",queue);removeEventListener("resize",queue);observer.disconnect();};
  },[moving]);
  async function copyEmail(){try{await navigator.clipboard.writeText(profile.email);setCopy("Email copied");}catch{setCopy(profile.email);}}
  return <><a className="skip" href="#cleaning">Skip to projects</a><div className="land" aria-hidden="true"><div className="valley"/><div className="eclipse"/><div className="valley ridge"/></div>
    <header><a className="brand" href="#opening" aria-label="MAZ · Back to opening">M<i>A</i>Z<span>.</span></a><div>{!moving&&<button onClick={()=>setMoving(true)}>Enable motion</button>}<button onClick={()=>setPanel("index")}>Index ☰</button></div></header>
    <main><section id="opening" className={"opening"+(panel==="intro"?"":" entered")}><img className="opening-person" src="./media/standing.webp" alt="Muhammad Abdullah Zakir" />
      <NameReveal/><p className="opening-location">Lahore, Pakistan</p>
      <div className="opening-foot"><p>Software development<br/>Data analytics & machine learning</p><a className="pill" href="#cleaning">Explore my work</a></div></section>
    <section className="scene about" id="about"><PortraitFrame src="./media/about.webp"/><div><p className="label">About</p><h2>Behind the work.</h2><p>I’m Muhammad Abdullah Zakir, a computer science student at KITAAS College. During my DecodeLabs internship, I used Python and SQL to trace how customers found a store and what they bought across 1,200 orders. That interest in making complex systems easier to understand also shapes my final-year project, AutoDeployOps.</p>
    <dl>{skills.map(([s,v])=><React.Fragment key={s}><dt>{s}</dt><dd>{v}</dd></React.Fragment>)}</dl></div></section>
    {chapters.map(c=><Work chapter={c} key={c.id}/>)}
    <section className="scene work" id="journey"><div><h2>My journey.</h2><p className="journey-lead">At KOT Enterprises, product research gave me a first look at how an online store works. At DecodeLabs, I studied the same business from the other side of the checkout, following orders, sales and referral data. My computer science degree connects that experience with the software I build today.</p><PortraitFrame src="./media/portrait-cutout-v2.webp"/></div><div className="entries">{education.map(e=><article key={e.title}><div className="logos">{e.logos.filter(l=>l!=="gcuf").map(l=><Logo name={l} key={l}/>)}</div><small>{e.when}</small><h3>{e.title}</h3><p>{e.place}</p></article>)}
    <article><Logo name="kot"/><h3>KOT Enterprises</h3><p>Three months in e-commerce, supporting product research, records and reporting.</p></article>
    <article className="certificate-card"><button ref={certificateThumb} className="cert-thumb" onClick={()=>setPanel("certificate")}><img src="./media/certificate.webp" alt="DecodeLabs certificate thumbnail"/></button><h3>DecodeLabs Internship</h3><p>Data Analytics · August–September 2026</p><button className="out" onClick={()=>setPanel("certificate")}>View certificate</button></article>
    <article><Logo name="navttc"/><h3>NAVTTC</h3><p>E-commerce training</p></article></div></section>
    </main><footer className="scene" id="contact"><img src="./media/contact.webp" alt="Abdullah" width="80" height="80"/><p className="label">Contact</p><h2>Get in touch.</h2><a className="email" href={"mailto:"+profile.email}>{profile.email}</a>
    <div className="links"><button onClick={copyEmail}>Copy email</button><External href={profile.github}>GitHub</External><External href={profile.linkedin}>LinkedIn</External></div><p role="status">{copy}</p>
    <button className="out" onClick={()=>{visit("opening");requestAnimationFrame(()=>setPanel("intro"));}}>Replay opening</button></footer>
    {panel==="intro"&&<Intro close={close}/>}
    {panel==="certificate"&&<Modal title="DecodeLabs certificate" kind="certificate-view" origin={certificateThumb.current} close={close}><img className="cert" src="./media/certificate.webp" alt="DecodeLabs internship certificate of completion for Muhammad Abdullah Zakir"/></Modal>}
    {panel==="index"&&<Modal title="Portfolio index" close={close}><h2>Index.</h2><label>Filter chapters <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All chapters</option>{[...new Set(chapters.map(c=>c.group))].map(g=><option key={g}>{g}</option>)}</select></label><nav>{[...(!filter?[["opening","Opening"],["about","About & skills"]]:[]),...chapters.filter(c=>!filter||c.group===filter).map(c=>[c.id,c.name]),...(!filter?[["journey","Education & experience"],["contact","Contact"]]:[])].map(([id,s])=><button key={id} onClick={()=>visit(id)}>{s}</button>)}</nav></Modal>}</>;
}
createRoot(document.getElementById("root")).render(<App/>);
