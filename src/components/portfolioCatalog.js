import { ArrowUpRight } from "lucide-react";
import { experienceData } from "./ExperienceComponent";
import { AssistantDetails, DigThroughDetails, digThrough, sideProjects } from "./ProjectsComponent";
import skills from "./skills.json";

export const still = name => process.env.PUBLIC_URL + "/stills/" + name + ".jpg";
export const jobs = experienceData.map(({company, role, duration, achievements}, i) => ({
  title: company, summary: duration, keywords: achievements.join(" "),
  caption: role,
  image: ["city", "towers", "studio"][i],
  details: <>
    <p>{duration}</p>
    <ul>{achievements.map(line => <li key={line}>{line}</li>)}</ul>
  </>
}));

export const projects = [
  {title: "IT Incident Management Assistant", caption: "Applied AI", keywords: "FastAPI LangGraph MCP LangChain OpenAI pgvector React TypeScript LangSmith Ragas RAG Docker", image: "servers", details: <AssistantDetails/>},
  ...sideProjects.map(({title, description, repo}, i) => ({
    title, keywords: description, caption: "Side project", image: i === 0 ? "road" : "soccer",
    details: <>
      <p>{description}</p>
      <a href={`https://github.com/HitheshMedavarapu/${repo}`} target="_blank" rel="noopener noreferrer">
        View on GitHub <ArrowUpRight/>
      </a>
    </>
  })),
  { ...digThrough, caption: "Fun project", keywords: digThrough.description, details: <DigThroughDetails /> }
];

const skillImages = ["laptop", "chip", "office", "servers", "stars", "city", "sunrise", "team"];
export const topics = Object.entries(skills).map(([title, list], i) => ({
  title, keywords: list, image: skillImages[i], caption: "Skills",
  details: <div className="tags">{list.replace(/\.$/, "").split(", ").map(item => <span key={item}>{item}</span>)}</div>
}));
