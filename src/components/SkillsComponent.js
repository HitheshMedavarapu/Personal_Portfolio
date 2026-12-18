import skills from "./skills.json";
export default function Skills(){
  return <section id="skills"><div className="wrap">
    <h2><small>03 /</small> Skills</h2>
    <div className="grid">{Object.entries(skills).map(([name,list])=>
      <div key={name}><h3>{name}</h3><p>{list}</p></div>)}</div>
  </div></section>;
}
