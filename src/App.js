import { useState } from "react";
import { MotionConfig } from "motion/react";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "./App.css";
import { views } from "./components/ViewSwitcher";
import Instagram from "./components/Instagram";
import Reddit from "./components/Reddit";
import YouTube from "./components/YouTube";
import Amazon from "./components/Amazon";
import Netflix from "./components/Netflix";
import "./Netflix.css";
import About from "./components/AboutmeComponent";
import Projects from "./components/ProjectsComponent";
import Publications from "./components/PublicationsComponent";
import Experience from "./components/ExperienceComponent";
import Skills from "./components/SkillsComponent";
import Contact from "./components/ContactPageComponent";
import Landing from "./components/LandingPageComponent";
import Nav from "./components/NavBarComponent";

export default function App() {
  const [dark,setDark] = useState(()=>localStorage.getItem("theme")==="dark");
  const [mode, updateMode] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get("mode");
    return views.find(view => view.toLowerCase() === requested?.toLowerCase()) || "Classic";
  });

  function setMode(next) {
    if (next === mode) return;
    const url = new URL(window.location.href);
    if (next === "Classic") url.searchParams.delete("mode");
    else url.searchParams.set("mode", next.toLowerCase());
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
    updateMode(next);
  }

  if (mode === "Instagram") return <MotionConfig reducedMotion="user">
    <Instagram setMode={setMode}/>
  </MotionConfig>;
  if (mode === "Reddit") return <MotionConfig reducedMotion="user">
    <Reddit setMode={setMode}/>
  </MotionConfig>;
  if (mode === "YouTube") return <MotionConfig reducedMotion="user">
    <YouTube setMode={setMode}/>
  </MotionConfig>;
  if (mode === "Amazon") return <MotionConfig reducedMotion="user">
    <Amazon setMode={setMode}/>
  </MotionConfig>;
  const netflix = mode === "Netflix";
  function toggle(){
    localStorage.setItem("theme",dark?"light":"dark");
    setDark(!dark);
  }
  return <MotionConfig reducedMotion="user">
    <div data-mode={mode} className={dark || netflix ? "site dark" : "site"} id="top">
      <Nav dark={dark} toggle={toggle} mode={mode} setMode={setMode}/>
      <main>
        {netflix ? <Netflix/> : <>
        <Landing dark={dark}/>
        <Experience/>
        <Projects/>
        <Publications/>
        <Skills/>
        <About/>
        </>}
      </main>
      <Contact/>
    </div>
  </MotionConfig>;
}
