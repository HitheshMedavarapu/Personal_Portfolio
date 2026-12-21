import portrait from "../assets/hithesh.jpeg";
import { useEffect, useRef, useState } from "react";
import { Bookmark, BriefcaseBusiness, CodeXml, Download, House, Library, Mail, Menu, Play, Search, UserRound, X } from "lucide-react";
import { jobs, projects, topics, still } from "./portfolioCatalog";
import { Intro } from "./LandingPageComponent";
import ViewSwitcher from "./ViewSwitcher";
import Publications from "./PublicationsComponent";
import About from "./AboutmeComponent";
import Contact from "./ContactPageComponent";
import resume from "../assets/resume.pdf";
import "../YouTube.css";

const groups = { Experience: jobs, Projects: projects, Skills: topics };
const tabs = { Home: House, Experience: BriefcaseBusiness, Projects: CodeXml, Skills: Library, Publications: Bookmark, About: UserRound };
const catalog = Object.values(groups).flat();

function Thumbnail({item, open}) {
  return <button className="yt-card" onClick={()=>open(item)}>
    <span className="yt-thumb" aria-hidden="true">
      <img src={still(item.image)} alt="" loading="lazy"/>
      <b>{item.title}</b>
      <Play fill="white"/>
    </span>
    <span className="yt-meta">
      <span className="yt-avatar">HM</span>
      <span><strong>{item.title}</strong>{item.caption}
        {item.summary && <span>{item.summary}</span>}
      </span>
    </span>
  </button>;
}

export default function YouTube({setMode}) {
  const [tab, setTab] = useState("Home");
  const [query, setQuery] = useState("");
  const [selected, select] = useState(null);
  const back = useRef(null);
  useEffect(() => { if (selected) back.current.focus({preventScroll:true}); }, [selected]);
  const [menu, toggleMenu] = useState(false);
  const term = query.trim().toLowerCase();
  const filtered = Object.entries(groups).filter(([name])=> term || tab === "Home" || tab === name)
    .map(([name,items])=>[name, items.filter(item =>
      [name,item.title,item.caption,item.summary,item.keywords].join(" ").toLowerCase().includes(term)
    )]).filter(([,items])=>items.length);
  function navigate(name) {
    setTab(name);
    setQuery("");
    select(null);
    toggleMenu(false);
    window.scrollTo({top:0,behavior:"instant"});
  }
  function open(item) {
    select(item);
    window.scrollTo({top:0,behavior:"instant"});
  }
  return <div className="site dark yt" data-mode="YouTube" id="top" onKeyDown={e=>{
    if (e.key === "Escape") {
      if (menu) toggleMenu(false);
      else if (selected) select(null);
    }
  }}>
    <header>
      <button aria-label="Menu" aria-expanded={menu} onClick={()=>toggleMenu(!menu)}><Menu/></button>
      <button className="yt-logo" onClick={()=>navigate("Home")}>
        <span><Play fill="white" stroke="none"/></span>YouTube
      </button>
      <form role="search" onSubmit={e=>{e.preventDefault();select(null);window.scrollTo({top:0,behavior:"instant"});}}>
        <input aria-label="Search portfolio" placeholder="Search portfolio" value={query}
          onChange={e=>{setQuery(e.target.value);select(null);setTab("Home");}}/>
        {query && <button type="button" aria-label="Clear search" onClick={()=>navigate("Home")}><X/></button>}
        <button aria-label="Search"><Search/></button>
      </form>
      <a href="#contact" className="yt-contact"><Mail/> Contact</a>
      <button className="yt-avatar" onClick={()=>navigate("About")} aria-label="About Hithesh">HM</button>
    </header>
    <ViewSwitcher mode="YouTube" onSelect={setMode}/>
    <div className={menu?"yt-layout expanded":"yt-layout"}>
      {menu && <button className="yt-overlay" aria-label="Close menu" onClick={()=>toggleMenu(false)}/>}
      <aside aria-label="Channel navigation">
        {Object.entries(tabs).map(([name,Icon])=>
          <button key={name} aria-pressed={!term && tab===name} onClick={()=>navigate(name)}><Icon/>{name}</button>)}
      </aside>
      <main>
        {selected ? <>
          <button ref={back} className="yt-back" onClick={()=>select(null)}>← Back to {term ? "results" : tab}</button>
          <div className="yt-watch">
            <div>
              <div className="yt-thumb"><img alt="" src={still(selected.image)}/><b>{selected.title}</b></div>
              <h1>{selected.title}</h1>
              <strong>{selected.caption}</strong>
              <div className="yt-description">{selected.details}</div>
            </div>
            <div><h2>Up next</h2>{catalog.filter(item=>item!==selected).slice(0,4).map(item=>
              <Thumbnail key={item.title} item={item} open={open}/>)}</div>
          </div>
        </> : <>
          {!term && <>
            <div className="yt-banner" style={{backgroundImage:`linear-gradient(90deg,#080c1ec9,transparent),url(${still("stars")})`}}>
              <span>Software Engineer</span>
              California, USA
            </div>
            <div className="yt-channel">
              <img className="yt-avatar" src={portrait} alt="Hithesh Medavarapu"/>
              <div>
                <h1>Hithesh Medavarapu</h1>
                <strong>@HitheshMedavarapu</strong> · 4 years of experience
                <Intro/>
                <div className="yt-actions">
                  <a href={resume} download="Hithesh-Medavarapu-Resume.pdf"><Download/> Résumé</a>
                  <a href="#contact"><Mail/> Contact</a>
                </div>
              </div>
            </div>
            <div className="yt-tabs">
              {Object.keys(tabs).map(name=><button key={name} aria-pressed={name===tab} onClick={()=>navigate(name)}>{name}</button>)}
            </div>
          </>}
          {term && <h2 aria-live="polite">{filtered.length ? "Results" : "No matches"} for “{query}”</h2>}
          {filtered.map(([name,items])=><div key={name} className="yt-row">
            <h2>{name}</h2>
            <div className="yt-grid">{items.map(item=><Thumbnail key={item.title} item={item} open={open}/>)}</div>
          </div>)}
          {!term && (tab==="Home" || tab==="Publications") && <Publications/>}
          {!term && (tab==="Home" || tab==="About") && <About showPortrait={false}/>}
        </>}
      </main>
    </div>
    <Contact/>
  </div>;
}
