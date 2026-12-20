import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Info, Play, X } from "lucide-react";
import "@fontsource/bebas-neue/latin-400.css";
import resume from "../assets/resume.pdf";
import { Intro } from "./LandingPageComponent";
import { Biography } from "./AboutmeComponent";
import Publications from "./PublicationsComponent";

import { still, jobs, projects, topics } from "./portfolioCatalog";

function Shelf({id, title, items, select}) {
  const rail = useRef(null);
  const [edges, setEdges] = useState({start:true, end:true});
  useEffect(() => {
    const node = rail.current;
    const measure = () => setEdges({
      start: node.scrollLeft < 2,
      end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 2
    });
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      node.removeEventListener("scroll", measure);
    };
  }, []);
  function move(direction) {
    rail.current.scrollBy({left: direction * rail.current.firstElementChild.offsetWidth});
  }
  return <section id={id} className="shelf">
    <div className="shelf-head">
      <h2>{title}</h2>
      {!(edges.start && edges.end) && <>
        <button disabled={edges.start} aria-label={`Previous ${title}`} onClick={()=>move(-1)}><ChevronLeft/></button>
        <button disabled={edges.end} aria-label={`Next ${title}`} onClick={()=>move(1)}><ChevronRight/></button>
      </>}
    </div>
    <div className="rail" ref={rail}>
      {items.map(item => <button key={item.title} className="poster" onClick={()=>select(item)} aria-haspopup="dialog">
        <img src={still(item.image)} loading="lazy" alt=""/>
        <span className="poster-title">{item.title}</span>
        <span className="poster-caption">{item.caption}</span>
        <Info aria-hidden="true"/>
      </button>)}
    </div>
  </section>;
}

function Details({item, dismiss}) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  return <dialog className="feature-modal" ref={dialog} aria-labelledby="feature-title"
    onCancel={dismiss} onClick={e=>{if (e.target === dialog.current) dismiss();}}>
    <div>
      <div className="feature-cover" style={{backgroundImage:`linear-gradient(transparent,#181818),url(${still(item.image)})`}}>
        <button aria-label="Close details" onClick={dismiss}><X/></button>
        <h2 id="feature-title">{item.title}</h2>
      </div>
      <div className="feature-copy">
        <strong>{item.caption}</strong>
        {item.details}
      </div>
    </div>
  </dialog>;
}

export default function Netflix() {
  const [selected, select] = useState(null);
  return <>
    <div className="billboard" style={{backgroundImage:`url(${still("earth")})`}}>
      <div>
        <div className="series"><b>H</b> Software Engineer</div>
        <h1>Hithesh Medavarapu</h1>
        <div className="credits">California, USA <span>•</span> 4 years of experience</div>
        <Intro/>
        <div className="film-actions">
          <a href="#experience"><Play fill="currentColor"/> Experience</a>
          <a href={resume} download="Hithesh-Medavarapu-Resume.pdf"><Download/> Résumé</a>
        </div>
      </div>
    </div>
    <Shelf id="experience" title="Experience" items={jobs} select={select}/>
    <Shelf id="projects" title="Projects" items={projects} select={select}/>
    <Shelf id="skills" title="Skills" items={topics} select={select}/>
    <Publications/>
    <section id="about"><div className="wrap"><h2>About me</h2><article><Biography/></article></div></section>
    {selected && <Details item={selected} dismiss={()=>select(null)}/>}
  </>;
}
