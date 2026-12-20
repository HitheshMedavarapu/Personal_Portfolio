import ViewSwitcher from "./ViewSwitcher";
import {useState} from "react";
import {Sun, Moon, ArrowUpRight, Menu, X} from "lucide-react";

export default function Nav({dark,toggle,mode,setMode}) {
  const [open,setOpen] = useState(false);
  const netflix = mode === "Netflix";
  return <>
  <header onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
    <div className="wrap bar">
      <a className="brand" href="#top" onClick={()=>setOpen(false)}>{netflix ? "HITHESH" : <>HM<span>.</span></>}</a>
      <nav className={open?"open":""}>
        {["Experience","Projects","Publications","Skills","About"].map(name=>
          <a key={name} href={"#"+name.toLowerCase()} onClick={()=>setOpen(false)}>{name}</a>)}
        <a className="mobile-contact" href="#contact" onClick={()=>setOpen(false)}>Let's talk</a>
      </nav>
      {!netflix && <button className="circle" onClick={toggle} aria-label="Dark mode" aria-pressed={dark}>{dark?<Sun/>:<Moon/>}</button>}
      <a className="pill small" href="#contact" onClick={()=>setOpen(false)}>Let's talk <ArrowUpRight/></a>
      <button className="menu circle" aria-expanded={open} aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
  <ViewSwitcher mode={mode} onSelect={next => {setOpen(false); setMode(next);}}/>
  </>;
}
