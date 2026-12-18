import {ArrowUpRight, ArrowUp} from "lucide-react";
export default function Contact(){
  return <footer id="contact"><div className="wrap">
    <h2>Let’s talk<span>.</span></h2>
    <a href="mailto:Hitheshmedavarapu@gmail.com">Hitheshmedavarapu@gmail.com <ArrowUpRight/></a>
    <div className="links">
      <a href="tel:+15513753458">+1 (551) 375-3458</a>
      <a href="https://www.linkedin.com/in/hithesh-medavarapu-05466a341/">LinkedIn <ArrowUpRight/></a>
      <a href="https://github.com/HitheshMedavarapu">GitHub <ArrowUpRight/></a>
      <a href="#top" aria-label="Back to top" className="circle"><ArrowUp/></a>
    </div>
  </div></footer>;
}
