import React from "react";
import { Grid, Box, Typography, Card, CardContent } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";


const educationDetails = [
	{
		institution: "SUNY New Paltz",
		degree: "Master of Science in Computer and Information Sciences",
		location: "New Paltz, NY",
		date: "May 2024",
		icon: faGraduationCap,
	},
	{
		institution: "KL University",
		degree: "Bachelor of Technology in Computer Science & Engineering",
		location: "India",
		date: "May 2022",
		icon: faGraduationCap,
	},
];

const AboutMeComponent = () => {
	return (
		<Box sx={{ padding: 4 }}>
			<Grid
				container
				spacing={4}
				sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}
			>
				{/* Left Section: About Me */}
				<Grid item xs={12} md={6}>
					<Typography
						variant="h4"
						gutterBottom
						sx={{
							"&::after": {
								content: '""',
								display: "block",
								width: "60px",
								height: "3px",
								backgroundColor: "#124E66",
								margin: "8px auto 0",
							},
						}}
					>
						About Me
					</Typography>
					<Typography variant="body1" paragraph sx={{ fontSize: "18px" }}>
						I’m a software engineer based in California with four years of experience building applications and distributed services for cybersecurity, banking and insurance.
					</Typography>
					<Typography variant="body1" paragraph sx={{ fontSize: "18px" }}>
						At Amazon, I build services that protect enterprise devices. I use Python, Go and AWS to reconcile security records, automate remediation and help support teams recover from failed tasks.
					</Typography>
					<Typography variant="body1" paragraph sx={{ fontSize: "18px" }}>
						At Popular Bank and Accenture, I built FastAPI services and React interfaces for customers making payments, managing policies and filing claims.
					</Typography>
				</Grid>

				{/* Right Section: Education */}
				<Grid item xs={12} md={6}>
					<Typography
						variant="h4"
						gutterBottom
						sx={{
							"&::after": {
								content: '""',
								display: "block",
								width: "60px",
								height: "3px",
								backgroundColor: "#124E66",
								margin: "8px auto 0",
							},
						}}
					>
						Education
					</Typography>
					{educationDetails.map((education, index) => (
						<Card
							key={index}
							variant="outlined"
							sx={{
								padding: "60px 40px",
								marginBottom: 2,
								display: "flex",
								flexDirection: "column",
								borderRadius: "16px",
								boxShadow: 3,
								"&:hover": {
									boxShadow: 6,
								},
							}}
						>
							<CardContent sx={{ textAlign: "center", padding: 3 }}>
								<FontAwesomeIcon
									icon={education.icon}
									size="2x"
									style={{ color: "#124E66" }}
								/>
								<Typography variant="h6" sx={{ marginTop: 2 }}>
									{education.degree}
								</Typography>
								<Typography
									variant="body1"
									sx={{
										marginTop: 1,
										fontSize: { xs: "1rem", md: "1.25rem" }, // Default size on small screens, larger on desktop
									}}
								>
									{education.institution}
								</Typography>
								<Typography
									variant="body2"
									sx={{
										fontSize: { xs: "0.875rem", md: "1.1rem" }, // Default size on small screens, larger on desktop
										marginTop: 0.5,
									}}
								>
									{education.location}
								</Typography>
								<Typography
									variant="body2"
									sx={{
										fontSize: { xs: "0.875rem", md: "1.1rem" }, // Default size on small screens, larger on desktop
										marginTop: 0.5,
									}}
								>
									{education.date}
								</Typography>
							</CardContent>
						</Card>
					))}
				</Grid>
			</Grid>
		</Box>
	);
};

export default AboutMeComponent;