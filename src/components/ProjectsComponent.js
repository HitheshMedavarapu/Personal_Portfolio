import { ArrowUpRight } from "lucide-react";

export const sideProjects = [
  {
    repo: "ImageProcessing",
    title: "Image Processing Playground",
    description: "I built a Python app to try out eight OpenCV filters with keyboard shortcuts. Press E to highlight edges, F to detect faces or O to track contours.",
  },
  {
    repo: "Predicting-Shot-outcome",
    title: "Predicting Soccer Shot Outcomes",
    description: "Can a neural network predict how a soccer shot will end? I explored that question in a Jupyter notebook using match events from Kaggle’s Football Events dataset.",
  },
];

export const digThrough = {
  title: "DigThrough",
  description: "Where would you surface if you dug straight through Earth? Pick a spot on the 3D globe or search for a city to find its antipode. Try Madrid and see where you land in New Zealand.",
  image: "digthrough",
};

export function DigThroughDetails() {
  return <>
    <p>{digThrough.description}</p>
    <div className="dig-links">
      <a href="https://hitheshmedavarapu.github.io/DigThrough/" target="_blank" rel="noopener noreferrer">
        Explore the globe <ArrowUpRight aria-hidden="true" />
      </a>
      <a href="https://github.com/HitheshMedavarapu/DigThrough" target="_blank" rel="noopener noreferrer">
        View on GitHub <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  </>;
}

export function AssistantDetails(){
  return <>
        <p>Three AI agents coordinate incident investigations through LangGraph and MCP. They retrieve relevant context with LangChain, OpenAI and pgvector, then surface findings in a React and TypeScript interface.</p>
        <p>I use LangSmith and Ragas to evaluate the assistant against two targets across 500+ test incidents.</p>
        <div className="metrics"><div><b>40%</b> faster investigations</div><div><b>90%</b> classification accuracy</div></div>
        <div className="tags">{["FastAPI","LangGraph","MCP","RAG","React","Docker"].map(t=><span key={t}>{t}</span>)}</div>
  </>;
}

export default function Projects(){
  return <section id="projects"><div className="wrap">
    <h2><small>02 /</small> Projects</h2>
    <article>
      <div><div className="mono">Applied AI</div><h3>IT Incident Management Assistant</h3></div>
      <div>
        <AssistantDetails/>
      </div>
    </article>
    <h3 className="side-heading">Side projects</h3>
    <div className="grid">
      {sideProjects.map(({ repo, title, description }) => (
        <a className="side-project" key={repo}
          href={`https://github.com/HitheshMedavarapu/${repo}`}
          target="_blank" rel="noopener noreferrer">
          <h4>{title}</h4>
          <p>{description}</p>
          <span>View on GitHub <ArrowUpRight aria-hidden="true" /></span>
        </a>
      ))}
    </div>
    <h3 className="side-heading" id="fun-projects">Fun projects</h3>
    <div className="fun-project">
      <img src={process.env.PUBLIC_URL + "/stills/" + digThrough.image + ".jpg"}
        loading="lazy" alt="DigThrough’s globe with a pin on New York" />
      <div>
        <h4>{digThrough.title}</h4>
        <DigThroughDetails />
      </div>
    </div>
  </div></section>;
}
