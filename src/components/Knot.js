import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

const { sin, cos, PI } = Math;
function point(t, angle) {
  const x = sin(t) + 2 * sin(2*t);
  const y = cos(t) - 2 * cos(2*t);
  const z = -sin(3*t);
  return [x*cos(angle)-y*sin(angle), y*cos(angle)+x*sin(angle), z];
}

// Draw successive cross sections of a trefoil, back to front.
function draw(canvas, angle) {
  const ctx = canvas.getContext("2d");
  const paper = getComputedStyle(canvas).backgroundColor;
  ctx.clearRect(0,0,1000,1000);
  ctx.fillStyle = paper;
  ctx.strokeStyle = getComputedStyle(canvas).color;
  ctx.lineWidth = 1.65;
  const rings = Array.from({length: 320}, (_,i) => {
    const t = 2*PI*i/320;
    const [x,y,z] = point(t,angle);
    const [a,b,c] = point(t+.001,angle);
    const tilt = Math.abs(c-z)/Math.hypot(a-x,b-y,c-z);
    return {x,y,z,tilt,rotation:Math.atan2(b-y,a-x)};
  });
  rings.sort((a,b)=>a.z-b.z).forEach(({x,y,tilt,rotation})=>{
    ctx.beginPath();
    ctx.ellipse(500+128*x,500+128*y,112*tilt,112,rotation,0,2*PI);
    ctx.fill();
    ctx.stroke();
  });
}

export default function Knot({dark}) {
  const canvas = useRef(null);
  const angle = useRef(.32);
  const reduced = useReducedMotion();
  const [play,setPlay] = useState(null);
  const running = play ?? !reduced;
  useEffect(()=>{
    const node = canvas.current;
    draw(node, .32);
    if (!running) return;
    let timer;
    const observer = new IntersectionObserver(([entry])=>{
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(()=>{
        angle.current += .002;
        node.style.transform = 'rotate('+(angle.current-.32)+'rad)';
      }, 40);
    });
    observer.observe(node);
    return ()=>{observer.disconnect();clearInterval(timer)};
  },[running,dark]);
  return <div className="art">
    <canvas ref={canvas} width="1000" height="1000" aria-hidden="true"/>
    <button className="circle" aria-label={running ? "Pause artwork" : "Rotate artwork"} onClick={()=>setPlay(!running)}>
      {running ? <Pause size={14}/> : <Play size={14}/>}
    </button>
  </div>;
}
