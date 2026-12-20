import {motion} from "motion/react";
import {ArrowDownRight, Download, MapPin} from "lucide-react";
import resume from "../assets/resume.pdf";
import Knot from "./Knot";

export function Intro(){
  return <p>I build distributed systems and full-stack applications. Currently at <strong>Amazon</strong>, I automate endpoint security and incident recovery.</p>;
}

export default function Landing({dark}) {
  return <div className="wrap hero">
    <motion.div className="intro" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
      <div className="mono role"><i/> Software Engineer</div>
      <h1>Hithesh<br/>Medavarapu<span>.</span></h1>
      <Intro/>
      <div className="actions">
        <a href="#experience" className="pill">View experience <ArrowDownRight/></a>
        <a href={resume} download="Hithesh-Medavarapu-Resume.pdf" className="pill outline">Résumé <Download/></a>
      </div>
      <div className="location"><MapPin size={16}/> California, USA</div>
    </motion.div>
    <Knot dark={dark}/>
  </div>;
}
