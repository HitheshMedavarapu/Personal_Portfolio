import { Box, Link, Typography } from "@mui/material";

export default function ContactPageComponent() {
  return (
    <Box sx={{ bgcolor: "#212A31", color: "white", py: 6, px: 2, display: "grid", justifyItems: "center", gap: 2 }}>
      <Typography variant="h4">Get in Touch</Typography>
      <Typography>Hithesh Medavarapu · California, USA</Typography>
      <Link color="inherit" href="mailto:Hitheshmedavarapu@gmail.com">Hitheshmedavarapu@gmail.com</Link>
      <Link color="inherit" href="tel:+15513753458">+1 (551) 375-3458</Link>
      <Link color="inherit" href="https://www.linkedin.com/in/hithesh-medavarapu-05466a341/">LinkedIn</Link>
    </Box>
  );
}
