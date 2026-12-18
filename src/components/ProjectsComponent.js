export default function Projects(){
  return <section id="projects"><div className="wrap">
    <h2><small>02 /</small> Projects</h2>
    <article>
      <div><div className="mono">Applied AI</div><h3>IT Incident Management Assistant</h3></div>
      <div>
        <p>Three AI agents coordinate incident investigations through LangGraph and MCP. They retrieve relevant context with LangChain, OpenAI and pgvector, then surface findings in a React and TypeScript interface.</p>
        <p>I use LangSmith and Ragas to evaluate the assistant against two targets across 500+ test incidents.</p>
        <div className="metrics"><div><b>40%</b> faster investigations</div><div><b>90%</b> classification accuracy</div></div>
        <div className="tags">{["FastAPI","LangGraph","MCP","RAG","React","Docker"].map(t=><span key={t}>{t}</span>)}</div>
      </div>
    </article>
  </div></section>;
}
