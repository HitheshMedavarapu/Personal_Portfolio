import { useEffect, useRef, useState } from "react";
import { Bookmark, Camera, ChevronLeft, ChevronRight, Download, Grid3X3, Heart, Link2, Search, Send, X } from "lucide-react";
import ViewSwitcher from "./ViewSwitcher";
import { jobs, projects, topics, still } from "./portfolioCatalog";
import { Biography } from "./AboutmeComponent";
import Publications from "./PublicationsComponent";
import Contact from "./ContactPageComponent";
import resume from "../assets/resume.pdf";
import "../Instagram.css";

const collections = {
  Experience: jobs,
  Projects: projects,
  Skills: topics,
  Research: [{title:"Flower identification with CNNs",caption:"IEEE · MECON 2022",image:"earth",details:<Publications/>}],
  About: [{title:"About me",caption:"Education & background",image:"sunrise",details:<Biography/>}]
};
const posts = Object.entries(collections).flatMap(([group,items])=>items.map(item=>({...item,group})));
const tabs = {Posts:Grid3X3,Liked:Heart,Saved:Bookmark};
const handle = "hitheshmedavarapu";

function Viewer({items, initial, close, marks, toggle}) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(initial);
  const item = items[index];
  function move(step) {
    setIndex(current=>(current+step+items.length)%items.length);
  }
  useEffect(()=>{
    const node = dialog.current;
    node.showModal();
    return ()=>node.close();
  },[]);
  return <dialog ref={dialog} className="ig-view" aria-labelledby="ig-title"
    onCancel={close} onClick={e=>{if(e.target===dialog.current)close();}}
    onKeyDown={e=>{
      if(e.key==="ArrowLeft") move(-1);
      if(e.key==="ArrowRight") move(1);
    }}>
    <div className="ig-frame">
      <div className="ig-photo">
        <img src={still(item.image)} alt=""/>
        {items.length>1 && <>
          <button aria-label="Previous post" onClick={()=>move(-1)}><ChevronLeft/></button>
          <button aria-label="Next post" onClick={()=>move(1)}><ChevronRight/></button>
          <span>{index+1} / {items.length}</span>
        </>}
      </div>
      <div className="ig-caption">
        <div className="ig-author"><span className="ig-mini">HM</span>{handle}
          <button aria-label="Close post" onClick={close}><X/></button>
        </div>
        <div className="ig-copy" key={item.title}>
          <h2 id="ig-title">{item.title}</h2>
          <strong>{item.caption}</strong>
          {item.details}
        </div>
        <div className="ig-actions">
          {["Liked","Saved"].map(name=>{
            const active=marks[name].includes(item.title);
            const Icon=tabs[name];
            return <button key={name} aria-pressed={active} aria-label={name==="Liked"?"Like":"Save"}
              onClick={()=>toggle(name,item.title)}><Icon fill={active?"currentColor":"none"}/></button>;
          })}
        </div>
      </div>
    </div>
  </dialog>;
}

export default function Instagram({setMode}) {
  const [viewer, show] = useState(null);
  const [tab, setTab] = useState("Posts");
  const [query, search] = useState("");
  const [marks,setMarks] = useState(()=>JSON.parse(localStorage.getItem("igPortfolio") || '{"Liked":[],"Saved":[]}'));
  const term = query.trim().toLowerCase();
  const filtered = posts.filter(item=>(tab==="Posts" || marks[tab].includes(item.title)) &&
    [item.title,item.caption,item.group,item.keywords,item.summary].join(" ").toLowerCase().includes(term));
  function toggle(name,title) {
    const list=marks[name];
    const next={...marks,[name]:list.includes(title)?list.filter(t=>t!==title):[...list,title]};
    setMarks(next);
    localStorage.setItem("igPortfolio",JSON.stringify(next));
  }
  function highlight(group) {
    show({items:posts.filter(item=>item.group===group),initial:0});
  }
  return <div className="site ig" id="top" data-mode="Instagram">
    <header>
      <a className="ig-word" href="#top" onClick={()=>{search("");setTab("Posts");}}><Camera/>Instagram</a>
      <label><Search/><input type="search" placeholder="Search posts" aria-label="Search posts" value={query} onChange={e=>search(e.target.value)}/></label>
      <a href="#contact" aria-label="Contact Hithesh"><Send/></a>
      <button className="ig-mini" aria-label="About Hithesh" onClick={()=>highlight("About")}>HM</button>
    </header>
    <ViewSwitcher mode="Instagram" onSelect={setMode}/>
    <main>
      <div className="ig-profile">
        <button className="ig-ring ig-avatar" onClick={()=>highlight("About")} aria-label="View profile">
          <span style={{backgroundImage:`linear-gradient(#08092d44,#08092d66),url(${still("stars")})`}}>HM</span>
        </button>
        <div className="ig-name">
          <h1>{handle}</h1>
          <a href={resume} download="Hithesh-Medavarapu-Resume.pdf"><Download/> Résumé</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="ig-counts"><span><b>{posts.length}</b> posts</span><span><b>{jobs.length}</b> roles</span><span><b>{projects.length}</b> projects</span></div>
        <div className="ig-bio">
          <b>Hithesh Medavarapu</b>
          <p>Software Engineer · California, USA</p>
          <div>Building distributed systems and automating endpoint security at Amazon.</div>
          <a href="https://github.com/HitheshMedavarapu"><Link2/> github.com/HitheshMedavarapu</a>
        </div>
      </div>
      <div className="ig-highlights">
        {Object.entries(collections).map(([group,items])=>
          <button key={group} onClick={()=>highlight(group)}>
            <span className="ig-ring"><img src={still(items[0].image)} alt=""/></span>{group}
          </button>)}
      </div>
      <div className="ig-tabs">
        {Object.entries(tabs).map(([name,Icon])=>
          <button key={name} aria-pressed={tab===name} onClick={()=>{setTab(name);search("");}}><Icon/>{name}</button>)}
      </div>
      <div className="ig-grid">
        {filtered.map((item,initial)=>
          <button key={item.title} onClick={()=>show({items:filtered,initial})} aria-haspopup="dialog">
            <img src={still(item.image)} alt="" loading="lazy"/>
            <span><small>{item.group}</small>{item.title}</span>
          </button>)}
      </div>
      {!filtered.length && <p className="ig-empty">{term?"No matching posts.":`Posts you ${tab==="Liked"?"like":"save"} will appear here on this device.`}</p>}
    </main>
    <Contact/>
    {viewer && <Viewer {...viewer} close={()=>show(null)} marks={marks} toggle={toggle}/>}
  </div>;
}
