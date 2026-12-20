export const experienceData = [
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

export default function Experience() {
  return <section id="experience"><div className="wrap">
    <h2><small>01 /</small> Experience</h2>
    {experienceData.map(({company,role,duration,achievements},index)=>
      <details key={company} open={index===0}>
        <summary><h3>{company}</h3><div>{role}<p>{duration}</p></div></summary>
        <ul>{achievements.map(line=><li key={line}>{line}</li>)}</ul>
      </details>)}
  </div></section>;
}
