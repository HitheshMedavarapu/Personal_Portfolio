import portrait from "../assets/hithesh.jpeg";
export function Biography(){
  return <>
      <p>I’m a California-based software engineer with four years of experience across cybersecurity, banking and insurance. My work spans the services that process payments and claims, the interfaces customers use to track them, and the tools that help teams recover when systems fail.</p>
      <div>
        <h3>SUNY New Paltz</h3>
        <p>MS in Computer and Information Sciences · New York · May 2024</p>
        <h3>KL University</h3>
        <p>BTech in Computer Science &amp; Engineering · India · May 2022</p>
      </div>
  </>;
}

export default function About({showPortrait = true}){
  return <section id="about"><div className="wrap">
    <h2>
      {showPortrait && <img className="about-portrait" src={portrait} loading="lazy" alt="Hithesh Medavarapu"/>}
      <small>05 /</small> About me
    </h2>
    <article>
      <Biography/>
    </article>
  </div></section>;
}
