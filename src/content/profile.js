
export const profile = {
	name: "Toby Clark",
	line: "Software engineer in Sydney",
	intro: [
		"I'm a software engineer in Sydney, a bit over three years into the job. I started out building websites in React and I still like the web, though most of my paid work has been backends and mobile apps.",
		"Outside work I'm rebuilding a Nissan 300ZX. The software side of that is one of the projects below.",
	],
	roles: [
		{
			org: "Ampol",
			where: "Sydney",
			when: "Feb 2026 to now",
			text: "I joined Ampol directly after contracting there. I'm leading a rebuild of the iOS and Android apps as one React Native and TypeScript app. There's more on how we're doing it in the Writing section.",
		},
		{
			org: "Digizoo",
			where: "Fintech consultancy",
			when: "Aug 2023 to Feb 2026",
			text: "I started on backend work in Java and Kotlin on AWS, with Kubernetes and Terraform. From March 2024 I was contracted out to Ampol's mobile apps. I took over the Android app within a couple of months, was Ampol's Temporary Mobile Lead across Android and iOS from October 2024, and shipped a from-scratch rebuild of the Android app in June 2025.",
		},
	],
	stack: [
		{ label: "Web", value: "TypeScript, React, HTML, CSS. This site, HSC Buddy and NSBL Manager v2 are all React." },
		{ label: "Mobile", value: "React Native and TypeScript, Android and iOS at Ampol. Kotlin Multiplatform with Compose in NSBL Manager v3." },
		{ label: "Backend and APIs", value: "Ktor, and Node.js with Express on Cloud Functions. I've built REST APIs and integrated plenty of other people's." },
		{ label: "Data", value: "PostgreSQL through Prisma and Exposed, and Firestore. Postgres is what I use day to day." },
		{ label: "Testing", value: "Jest in NSBL Manager v2. Unit tests on the v3 server, with one verify command that CI runs on every pull request. pytest for the 300ZX project." },
		{ label: "Infra", value: "Docker and Compose, Linux and macOS command line, AWS with Terraform and Kubernetes at Digizoo, GCP for NSBL, Git." },
	],
	contact: [
		{ label: "Email", href: "mailto:me@tobyclark.dev", text: "me@tobyclark.dev" },
		{ label: "GitHub", href: "https://github.com/tobsterclark", text: "github.com/tobsterclark" },
		{ label: "LinkedIn", href: "https://www.linkedin.com/in/toby-clark-b47678243", text: "linkedin.com/in/toby-clark-b47678243" },
	],
};
