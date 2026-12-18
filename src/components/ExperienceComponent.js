import React from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";

const experienceData = [
	{
		role: "Software Development Engineer I",
		company: "Amazon",
		duration: "Jul 2025 – Present · San Luis Obispo, CA",
		achievements: [
			"Integrated internal services with endpoint detection and response platforms to automate security enforcement and remediation using Python, Go, Bash and PowerShell.",
			"Built a daily reconciliation pipeline that matches asset returns with security records and resolves stale tasks. SQS, SNS and EventBridge handle batches and retries.",
			"Developed a reusable S3 reader that processes large files in chunks with Python, Boto3 and Lambda, reducing memory use and timeouts.",
			"Redesigned DynamoDB schemas and REST APIs to work within the 400 KB item limit and add devices without restarting active security tasks.",
			"Automated ticket responses with an AI chatbot and used AI to retry queued messages after API throttling failures.",
			"Standardized infrastructure deployments with AWS CDK and TypeScript.",
		],
	},
	{
		role: "Software Engineer",
		company: "Popular Bank",
		duration: "Jul 2024 – Jun 2025 · New York, NY",
		achievements: [
			"Built FastAPI endpoints for onboarding, accounts, payments, authentication and transaction history, plus reusable React and TypeScript components across seven banking workflows.",
			"Supported over 100,000 banking transactions per month with asynchronous payment processing and status updates using Lambda, SQS and DynamoDB.",
			"Optimized SQL queries and DynamoDB indexes and secured document and API access with S3, API Gateway and IAM.",
			"Automated deployments and testing with AWS CDK, Docker, GitHub Actions and Pytest, and monitored production in CloudWatch.",
		],
	},
	{
		role: "Software Engineer",
		company: "Accenture",
		duration: "Jan 2021 – Jul 2022 · India",
		achievements: [
			"Built Python services for enrollment, premiums and coverage checks. FastAPI and Pydantic APIs validated eligibility and requests for over 15,000 claims each month.",
			"Created reusable React and TypeScript components for reviewing policies, submitting claims and tracking their status.",
			"Cut query execution time by 20% by optimizing SQL joins, subqueries and data access.",
			"Reduced synchronous processing time by 25% by moving claims validation and policy updates to background tasks with Lambda, SQS and AsyncIO.",
			"Automated builds, tests and deployments with Docker, Jenkins and Pytest.",
		],
	},
];

const ExperienceComponent = () => {
	return (
		<Box
			sx={{
				backgroundColor: "#212A31",
				p: { xs: 1, sm: 4 },
				color: "#fff",
				minHeight: "100vh",
				position: "relative",
			}}
		>
			<Typography
				variant="h4"
				align="center"
				sx={{
					margin: "20px 0px",
					"&::after": {
						content: '""',
						display: "block",
						width: "60px",
						height: "3px",
						backgroundColor: "#D3D9D4",
						margin: "8px auto 0",
					},
				}}
			>
				Professional Experience
			</Typography>

			<Box sx={{ position: "relative", width: "100%" }}>
				{/* Continuous vertical line */}
				<Box
					sx={{
						position: "absolute",
						left: { xs: "5%", sm: "10%" },
						top: 0,
						bottom: 0,
						width: "2px",
						backgroundColor: "#aaa",
						zIndex: 1,
					}}
				/>

				{experienceData.map((item) => (
					<Card key={item.company} sx={{ ml: "12%", width: "84%", mb: 3, bgcolor: "#124E66", color: "white", textAlign: "left" }}>
						<CardContent>
							<Typography variant="h5">{item.role} · {item.company}</Typography>
							<Typography sx={{ color: "#D3D9D4" }}>{item.duration}</Typography>
							<Box component="ul" sx={{ pl: 2.5, mb: 0 }}>
								{item.achievements.map((text) => (
									<Typography component="li" key={text} sx={{ mt: 1 }}>{text}</Typography>
								))}
							</Box>
						</CardContent>
					</Card>
				))}
			</Box>
		</Box>
	);
};

export default ExperienceComponent;
