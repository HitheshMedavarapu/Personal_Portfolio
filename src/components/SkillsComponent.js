import { Box, Typography } from "@mui/material";
import skills from "./skills.json";

export default function SkillsComponent() {
  return (
    <Box sx={{ bgcolor: "#efefef", p: 4 }}>
      <Typography variant="h4" gutterBottom>Technical Skills</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { md: "1fr 1fr" }, gap: 2, maxWidth: 1100, mx: "auto", textAlign: "left" }}>
        {Object.entries(skills).map(([category, items]) => (
          <Box key={category} sx={{ bgcolor: "white", borderRadius: 2, p: 2 }}>
            <Typography variant="h6" color="#124E66">{category}</Typography>
            <Typography>{items}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
