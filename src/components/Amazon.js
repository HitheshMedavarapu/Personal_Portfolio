import { useEffect, useRef, useState } from "react";
import { Download, MapPin, Search, ShoppingCart, X } from "lucide-react";
import { jobs, projects, topics, still } from "./portfolioCatalog";
import { Intro } from "./LandingPageComponent";
import ViewSwitcher from "./ViewSwitcher";
import About from "./AboutmeComponent";
import Publications from "./PublicationsComponent";
import Contact from "./ContactPageComponent";
import resume from "../assets/resume.pdf";
import "../Amazon.css";

const groups = { Experience: jobs, Projects: projects, Skills: topics };

function Product({item, close, saved, toggle}) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  return <dialog ref={dialog} className="product" aria-labelledby="product-name"
    onCancel={close} onClick={e => { if (e.target === dialog.current) close(); }}>
    <div>
      <button className="close-product" aria-label="Close details" onClick={close}><X/></button>
      <h2 id="product-name">{item.title}</h2>
      <strong>{item.caption}</strong>
      {item.details}
      <button className="gold" onClick={toggle}>{saved ? "Remove from list" : "Add to list"}</button>
    </div>
  </dialog>;
}

export default function Amazon({setMode}) {
  const [selected, select] = useState(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [listOnly, setListOnly] = useState(false);
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("portfolioList") || "[]"));
  const catalog = useRef(null);
  const term = query.trim().toLowerCase();
  const filtering = term || category !== "All" || listOnly;
  const results = Object.entries(groups).map(([name, items]) => [name, items.filter(item =>
    (category === "All" || category === name) &&
    (!listOnly || saved.includes(item.title)) &&
    [name, item.title, item.caption, item.summary, item.keywords].join(" ").toLowerCase().includes(term)
  )]).filter(([,items]) => items.length);
  function browse(name = "All", list = false) {
    setQuery("");
    setCategory(name);
    setListOnly(list);
    catalog.current.scrollIntoView();
  }
  function toggle(title) {
    const next = saved.includes(title) ? saved.filter(t => t !== title) : [...saved, title];
    setSaved(next);
    localStorage.setItem("portfolioList", JSON.stringify(next));
  }
  return <div id="top" className="site shop" data-mode="Amazon">
    <header>
      <div className="shop-top">
        <a href="#top" className="shop-brand" onClick={()=>browse()}>hithesh
          <svg viewBox="0 0 100 20" aria-hidden="true"><path d="M3 2 Q44 33 92 5 Q48 24 3 2 M78 4 Q90 -1 98 2 Q98 11 90 17 L94 5Z" fill="#ff9900"/></svg>
        </a>
        <div className="shop-location"><MapPin/><div>Based in<b>California, USA</b></div></div>
        <form role="search" onSubmit={e=>{e.preventDefault();catalog.current.scrollIntoView();}}>
          <select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}>
            {["All", ...Object.keys(groups)].map(name=><option key={name}>{name}</option>)}
          </select>
          <input type="search" aria-label="Search portfolio" placeholder="Search portfolio" value={query} onChange={e=>setQuery(e.target.value)}/>
          <button aria-label="Search"><Search/></button>
        </form>
        <a href="#contact">Get in touch<b>Contact me</b></a>
        <button className="cart" aria-pressed={listOnly} onClick={()=>browse("All", !listOnly)}>
          <ShoppingCart/><span>{saved.length}</span>My list
        </button>
      </div>
      <div className="shop-links">
        {["All", ...Object.keys(groups)].map(name=><button key={name} onClick={()=>browse(name)}>{name}</button>)}
        <a href="#publications">Publications</a><a href="#about">About</a>
      </div>
    </header>
    <ViewSwitcher mode="Amazon" onSelect={setMode}/>
    <main>
      <div className="shop-hero">
        <div>
          <strong>Software Engineer · 4 years of experience</strong>
          <h1>Hithesh Medavarapu</h1>
          <Intro/>
          <a className="gold" href={resume} download="Hithesh-Medavarapu-Resume.pdf"><Download/> Download résumé</a>
        </div>
      </div>
      <div className="catalog" ref={catalog}>
        {filtering && <div className="shop-status">
          <strong aria-live="polite">{listOnly ? "My list" : "Results"} ({results.reduce((n,[,items])=>n+items.length,0)})</strong>
          <button onClick={()=>browse()}>Show all</button>
        </div>}
        {!results.length && <p className="shop-empty">{listOnly && !saved.length ? "Your list is empty. Add a role, project or skill to revisit it here." : "No matches. Try a different keyword or category."}</p>}
        {results.map(([name,items])=><section key={name} className="aisle">
          <h2>{name}</h2>
          <div className="shop-grid">
            {items.map(item=><div className="listing" key={item.title}>
              <button className="product-link" onClick={()=>select(item)} aria-haspopup="dialog">
                <img loading="lazy" src={still(item.image)} alt=""/>
                <h3>{item.title}</h3>
                <span>{item.caption}</span>
                {item.summary && <p>{item.summary}</p>}
              </button>
              <div>
                <button onClick={()=>select(item)}>View details</button>
                <button className="gold" aria-pressed={saved.includes(item.title)} onClick={()=>toggle(item.title)}>
                  {saved.includes(item.title) ? "Remove from list" : "Add to list"}
                </button>
              </div>
            </div>)}
          </div>
        </section>)}
      </div>
      <Publications/>
      <About/>
    </main>
    <Contact/>
    {selected && <Product item={selected} close={()=>select(null)} saved={saved.includes(selected.title)} toggle={()=>toggle(selected.title)}/>}
  </div>;
}
