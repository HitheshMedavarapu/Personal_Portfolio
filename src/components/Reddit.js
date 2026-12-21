import portrait from "../assets/hithesh.jpeg";
import { useState } from "react";
import { ArrowBigDown, ArrowBigUp, Bookmark, Briefcase, CodeXml, Download, GraduationCap, House, Mail, Menu, MessageSquareText, Newspaper, Pin, Search, Wrench, X } from "lucide-react";
import ViewSwitcher from "./ViewSwitcher";
import { jobs, projects, topics, still } from "./portfolioCatalog";
import { experienceData } from "./ExperienceComponent";
import { Intro } from "./LandingPageComponent";
import { Biography } from "./AboutmeComponent";
import Publications from "./PublicationsComponent";
import Contact from "./ContactPageComponent";
import resume from "../assets/resume.pdf";
import "../Reddit.css";

const sections = {Experience: Briefcase, Projects: CodeXml, Skills: Wrench, Publications: Newspaper, About: GraduationCap};
const posts = [
  ...jobs.map((job,i)=>({...job, group:"Experience", preview:experienceData[i].achievements[0]})),
  ...projects.map(item=>({...item, group:"Projects", preview:item.caption === "Applied AI"
    ? "Three AI agents use FastAPI, LangGraph and MCP to investigate IT incidents." : item.keywords})),
  ...topics.map(item=>({...item, group:"Skills", preview:item.keywords})),
  {group:"Publications",title:"Flower identification with deep learning",preview:"IEEE · International Mobile and Embedded Technology Conference (MECON) 2022",keywords:"CNN classification",details:<Publications/>},
  {group:"About", title:"About me and my education",preview:"From KL University to SUNY New Paltz",keywords:"Computer Science Engineering MS BTech California",details:<Biography/>}
];

function Post({post, saved, toggle, vote, onVote}) {
  const [expanded, expand] = useState(false);
  const Icon = sections[post.group];
  return <article className="rd-post">
    <div className="rd-byline"><Icon/> r/{post.group} <span>• u/HitheshMedavarapu</span>
      {post === posts[0] && <Pin aria-label="Pinned"/>}
    </div>
    <button className="rd-title" aria-expanded={expanded} onClick={()=>expand(!expanded)}>
      {post.title}{post.group==="Experience" && " · "+post.caption}
    </button>
    {!expanded && post.summary && <div className="rd-date">{post.summary}</div>}
    {expanded ? <div className="rd-content">{post.details}</div> : <p>{post.preview}</p>}
    {post.group==="Projects" && <img className="rd-image" src={still(post.image)} loading="lazy" alt=""/>}
    <div className="rd-tools">
      <div className="rd-votes" title="Your vote on this device">
        <button aria-label="Upvote" aria-pressed={vote===1} onClick={()=>onVote(1)}><ArrowBigUp/></button>
        {vote || "Vote"}
        <button aria-label="Downvote" aria-pressed={vote===-1} onClick={()=>onVote(-1)}><ArrowBigDown/></button>
      </div>
      <button aria-expanded={expanded} onClick={()=>expand(!expanded)}><MessageSquareText/>{expanded?"Collapse":"Details"}</button>
      <button aria-pressed={saved} onClick={toggle}><Bookmark fill={saved?"currentColor":"none"}/>{saved?"Saved":"Save"}</button>
    </div>
  </article>;
}

export default function Reddit({setMode}) {
  const [group, setGroup] = useState("Home");
  const [query, search] = useState("");
  const [drawer, showDrawer] = useState(false);
  const [saved, setSaved] = useState(()=>JSON.parse(localStorage.getItem("redditBookmarks") || "[]"));
  const [votes, setVotes] = useState({});
  const term = query.trim().toLowerCase();
  const results = posts.filter(post =>
    (group==="Home" || group===post.group || (group==="Saved" && saved.includes(post.title))) &&
    [post.group, post.title, post.preview, post.keywords, post.caption, post.summary].join(" ").toLowerCase().includes(term));
  function choose(name) {
    setGroup(name);
    search("");
    showDrawer(false);
    window.scrollTo({top:0,behavior:"instant"});
  }
  function bookmark(title) {
    const next = saved.includes(title) ? saved.filter(t=>t!==title) : [...saved,title];
    setSaved(next);
    localStorage.setItem("redditBookmarks",JSON.stringify(next));
  }
  function link(name, Icon, label=name) {
    return <button key={name} aria-pressed={group===name} onClick={()=>choose(name)}><Icon/>{label}</button>;
  }
  return <div className="site dark rd" id="top" data-mode="Reddit" onKeyDown={e=>{if (e.key==="Escape") showDrawer(false);}}>
    <header>
      <button className="rd-menu" aria-label="Menu" aria-expanded={drawer} onClick={()=>showDrawer(!drawer)}>{drawer?<X/>:<Menu/>}</button>
      <button className="rd-brand" onClick={()=>choose("Home")}>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="20" fill="#ff4500"/>
          <path d="m20 16 2-9 8 2" stroke="white" strokeWidth="2" fill="none"/>
          <circle cx="30" cy="9" r="2.5" fill="white"/>
          <ellipse cx="20" cy="23" rx="13" ry="9" fill="white"/>
          {[9,31].map(x=><circle key={x} cx={x} cy="19" r="3.6" fill="white"/>)}
          {[15,25].map(x=><circle key={x} cx={x} cy="22" r="2" fill="#ff4500"/>)}
          <path d="M15 26Q20 30 25 26" fill="none" stroke="#ff4500" strokeWidth="1.6"/>
        </svg>reddit
      </button>
      <label><Search/><input type="search" aria-label="Search posts" placeholder="Search posts" value={query}
        onChange={e=>{search(e.target.value);window.scrollTo({top:0,behavior:"instant"});}}/></label>
      <a className="rd-orange" href="#contact"><Mail/> Contact</a>
    </header>
    <ViewSwitcher mode="Reddit" onSelect={setMode}/>
    <div className="rd-layout">
      {drawer && <button className="rd-shade" aria-label="Close menu" onClick={()=>showDrawer(false)}/>}
      <aside className={drawer?"rd-open":""}>
        {link("Home", House)}
        {link("Saved",Bookmark,`Saved (${saved.length})`)}
        <div>Communities</div>
        {Object.entries(sections).map(([name,Icon])=>link(name,Icon,"r/"+name))}
      </aside>
      <main>
        <div className="rd-banner" style={{backgroundImage:`url(${still("sunrise")})`}}/>
        <div className="rd-identity">
          <img src={portrait} alt="Hithesh Medavarapu"/>
          <div><h1>Hithesh Medavarapu</h1>u/HitheshMedavarapu</div>
          <a href={resume} className="rd-orange" download="Hithesh-Medavarapu-Resume.pdf"><Download/> Résumé</a>
        </div>
        <div className="rd-columns">
          <div className="rd-feed">
            <div className="rd-tabs">
              {["Home","Saved",...Object.keys(sections)].map(name=>
                <button key={name} aria-pressed={name===group} onClick={()=>choose(name)}>{name==="Home"?"Overview":name}</button>)}
            </div>
            {!results.length && <p role="status">{term?"No matching posts in this feed.":"Save posts to find them here on this device."}</p>}
            {results.map(post=><Post key={post.title} post={post} saved={saved.includes(post.title)}
              toggle={()=>bookmark(post.title)} vote={votes[post.title]}
              onVote={value=>setVotes({...votes,[post.title]: votes[post.title]===value?0:value})}/>)}
          </div>
          <div className="rd-profile">
            <h2>Software Engineer</h2>
            <p>California, USA · 4 years of experience</p>
            <Intro/>
            <button onClick={()=>choose("About")}>About &amp; education</button>
            <div>Portfolio</div>
            {Object.entries(sections).map(([name,Icon])=>link(name,Icon,name+" · "+posts.filter(p=>p.group===name).length))}
          </div>
        </div>
      </main>
    </div>
    <Contact/>
  </div>;
}
