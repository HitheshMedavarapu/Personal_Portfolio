import { Box, Typography } from "@mui/material";

export default function ProjectsComponent() {
  return (
    <Box sx={{ maxWidth: 820, mx: "auto", px: 3, py: 6 }}>
      <Typography variant="h4" gutterBottom>Projects</Typography>
      <Typography variant="h5" color="#124E66" gutterBottom>
        Agentic AI-Powered IT Incident Management Assistant
      </Typography>
      <Typography paragraph>
        I built an assistant that coordinates three AI agents to investigate IT incidents.
        It uses FastAPI, LangGraph and MCP, with LangChain, OpenAI and pgvector
        to retrieve relevant context for each incident.
      </Typography>
      <Typography paragraph>
        I built the interface with React and TypeScript and used LangSmith and Ragas
        for evaluation. The project targets 40% faster investigations and 90%
        classification accuracy across more than 500 test incidents.
      </Typography>
    </Box>
  );
}
