export interface Experience {
	company: string;
	role: string;
	period: string;
	highlights: string[];
}

export interface SkillCategory {
	title: string;
	icon: string;
	color: "orange" | "teal" | "purple" | "green" | "yellow";
	skills: string[];
}

export interface Education {
	institution: string;
	degree: string;
	period: string;
}

export interface Certification {
	name: string;
	year: string;
}

export const RESUME = {
	name: "Luong Phung",
	nickname: "Niko",
	handle: "niko0xdev",
	title: "AI & Fullstack Engineer",
	subtitle: "Technical Lead",
	summary:
		"AI-focused Software Engineer with 11+ years of experience in backend engineering, frontend engineering, distributed systems, AI/LLM integration, and large-scale data pipelines. Skilled in architecting cloud-native infrastructures, vector search systems, microservices, and high-performance data platforms.",
	contact: {
		email: "niko0xdev@gmail.com",
		phone: "+84-83-9082345",
		linkedin: "duyluongphung",
		github: "niko0xdev",
		location: "Ho Chi Minh City, Vietnam",
	},
	stats: [
		{ label: "Years XP", value: "11+" },
		{ label: "Companies", value: "5" },
		{ label: "Focus", value: "AI + Fullstack" },
	],
	experience: [
		{
			company: "Naver Vietnam",
			role: "AI & Fullstack Engineer - Technical Lead",
			period: "Jul 2022 - Present",
			highlights: [
				"Designed and deployed LLM-powered systems using Llama3, Qwen2, GPT APIs, and Ollama to automate internal workflows",
				"Built RAG pipelines using OpenSearch k-NN and ElasticSearch for knowledge retrieval and multi-step reasoning",
				"Built full-stack apps with Golang (REST/gRPC) and Next.js (React, SSR) for real-time dashboards and AI-driven UIs",
				"Developed production-ready AI chat assistants with conversation memory, context routing, and multi-model inference",
				"Architected backend microservices in Go, Python, Node.js, Kafka, gRPC, Redis, and PostgreSQL",
				"Designed CI/CD systems using GitHub Actions and deployed on Kubernetes in Naver Cloud",
			],
		},
		{
			company: "ShiftAsia",
			role: "Data & Fullstack Engineer - Technical Lead",
			period: "Feb 2021 - May 2022",
			highlights: [
				"Designed distributed event-driven architectures using AWS Kinesis, Lambda, and gRPC for real-time AI data pipelines",
				"Built microservices in Go, Python, and Java powering real-time analytics and automation",
				"Implemented observability solutions using OpenTelemetry, Jaeger, CloudWatch, and ELK",
				"Built developer tooling and dashboards using Next.js frontend and Python backend APIs",
				"Drove DevOps modernization with Kubernetes, GitHub Actions, and serverless architectures",
			],
		},
		{
			company: "FPT Software",
			role: "AI/Data & Fullstack Engineer - Solution Architect",
			period: "Sept 2017 - Jan 2021",
			highlights: [
				"Designed AI call-center intelligence pipelines integrating AWS S3, IBM call-center APIs, and PyTorch inference",
				"Led migration from Teradata to HDFS + PySpark improving large-scale data processing",
				"Built ETL pipelines for ML feature extraction, time-series analytics, and large-scale data ingestion",
				"Built SDK platform services and developer dashboards using Python, .NET, Angular, and TypeScript",
				"Architected backend and data systems across AWS, Azure, and GCP",
			],
		},
		{
			company: "TPS Solution",
			role: "Backend Engineer",
			period: "Apr 2016 - Aug 2017",
			highlights: [
				"Developed backend services and automation features using .NET, Node.js, and Python",
				"Implemented GitLab CI pipelines to improve release reliability",
				"Performed early AWS cloud R&D supporting transition toward AI/data workloads",
			],
		},
		{
			company: "KIOTEC",
			role: "Software Engineer",
			period: "May 2014 - Feb 2016",
			highlights: [
				"Built IoT telemetry and data ingestion workflows using Echonet Lite, AWS IoT, MQTT, and ESP32",
				"Developed embedded sensor firmware in C/C++ for real-time data acquisition",
				"Created backend modules in Java EE and Node.js for IoT monitoring and dashboards",
			],
		},
		{
			company: "NTT Data",
			role: "Software Engineer Intern",
			period: "Jan 2014 - Mar 2014",
			highlights: [
				"Developed internal management features using Java EE + MyBatis as part of enterprise development training",
			],
		},
	] satisfies Experience[],
	skillCategories: [
		{
			title: "AI / ML",
			icon: ">>",
			color: "orange",
			skills: ["LLMs", "RAG", "Vector Search", "PyTorch"],
		},
		{
			title: "Backend",
			icon: ">>",
			color: "teal",
			skills: ["Go", "Python", "Node.js", "Java", "gRPC", "Kafka"],
		},
		{
			title: "Frontend",
			icon: ">>",
			color: "purple",
			skills: ["Next.js", "React", "Angular", "Tailwind CSS", "shadcn/ui"],
		},
		{
			title: "Data Eng",
			icon: ">>",
			color: "green",
			skills: ["ETL", "PySpark", "Timeseries", "Elastic/OpenSearch"],
		},
		{
			title: "Cloud & DevOps",
			icon: ">>",
			color: "yellow",
			skills: [
				"AWS",
				"GCP",
				"Naver Cloud",
				"Kubernetes",
				"Docker",
				"GitHub Actions",
			],
		},
	] satisfies SkillCategory[],
	education: [
		{
			institution: "University of Information Technology - VNU",
			degree: "BS in Software Engineering",
			period: "2012 - 2017",
		},
	] satisfies Education[],
	certifications: [
		{ name: "AWS Solutions Architect Associate", year: "2024" },
	] satisfies Certification[],
} as const;
