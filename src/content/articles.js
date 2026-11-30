
export const articles = [
	{
		id: "agents",
		commands: ["writing", "article", "agents", "ai", "blog"],
		title: "How I build with AI agents",
		blurb: "The agent setup in the NSBL Manager repo: who does what, what has to pass, and what I still decide myself.",
		sections: [
			{
				heading: "What it is",
				blocks: [
					{
						kind: "p",
						text: "NSBL Manager's repo has a small set of files that split the work between several agents. A main agent plans and coordinates, and it hands the actual work to separate agents with different jobs: write tickets, build, review, test the running app. Nothing merges until each of them has signed off, and I do the merging.",
					},
					{
						kind: "p",
						text: "I didn't start with this. It grew out of the usual problems: an agent saying it was done when it wasn't, or reviewing its own work and finding nothing wrong. Most of the rules below came from one of those happening.",
					},
				],
			},
			{
				heading: "One contract, read by every tool",
				blocks: [
					{
						kind: "p",
						text: "`AGENTS.md` at the repo root is the contract. It lists the modules, the commands, the validation steps and the non-negotiable rules. `CLAUDE.md` is just a pointer that imports it, so Claude Code and Copilot both read the same file and there's one place to fix a rule.",
					},
					{
						kind: "excerpt",
						source: "AGENTS.md",
						text: "`README.md` covers setup, environments and structure for humans. This file is the agent contract.",
					},
					{
						kind: "p",
						text: "Where a rule can be checked by a machine, it is. A Gradle task called `checkConventions` fails the build on things like Material 2 imports, `java.util.UUID`, hardcoded colours and `StateFlow`.",
					},
				],
			},
			{
				heading: "Roles",
				blocks: [
					{
						kind: "p",
						text: "Each role is a file in `.agents/agents/` that sets its model, its tools and its limits. The code reviewer has no edit tool.",
					},
					{
						kind: "list",
						items: [
							"**Project manager** is the main agent. It groups tickets into workstreams and spawns the others. It never writes code and never checks the result itself.",
							"**Business analyst** turns a request into GitHub issues with acceptance criteria that can be tested. It is not allowed to put implementation detail in a ticket.",
							"**Developer** works in its own git worktree and branch. It writes a battleplan first and stops until it's approved.",
							"**Code reviewer** reads the diff adversarially. It runs on a stronger model than the developer and is read-only.",
							"**QA tester and UI reviewer** drive the real running desktop app through the Compose Hot Reload MCP server and check it against the ticket's criteria.",
						],
					},
					{
						kind: "excerpt",
						source: ".agents/agents/code-reviewer.md",
						text: "tools: Read, Grep, Glob, Bash\nmodel: opus\n\nRead-only: never edit, write, commit, stash or switch branches.",
					},
				],
			},
			{
				heading: "The loop",
				blocks: [
					{
						kind: "flow",
						steps: [
							{ title: "Tickets", text: "The business analyst writes them as GitHub issues. The PM groups them into workstreams, one branch and one PR each." },
							{ title: "Battleplan", text: "The developer writes a plan and stops. The PM checks it against every acceptance criterion and rejects anything that's extra." },
							{ title: "Build", text: "The developer implements it, then runs the gate (below) on a clean tree." },
							{ title: "Code review", text: "A different agent reviews the diff. Findings go back to the original developer." },
							{ title: "QA, then UI review", text: "They run the live app and attach screenshots as evidence." },
							{ title: "Pull request", text: "Opened last, only when every gate has passed. I review it and merge it." },
						],
					},
					{
						kind: "p",
						text: "Anything sent back by review, QA or UI review goes to the original developer and then re-enters from code review. A fix made after QA goes back through code review, QA and UI review.",
					},
					{
						kind: "excerpt",
						source: ".agents/skills/feature-squad-workflow/SKILL.md",
						text: "The PM never writes code. Not a one-line fix. Spawn or re-engage the developer.",
					},
				],
			},
			{
				heading: "The gate and the receipt",
				blocks: [
					{
						kind: "p",
						text: "`./gradlew verify` is the single gate. It runs the convention checks, compiles every frontend target and the server, and runs the server tests. CI runs the same command, so there's one definition of passing.",
					},
					{
						kind: "p",
						text: "On a clean tree it also writes a receipt: a small JSON file named after the full commit SHA, with the status in it. A reviewer or tester starts by checking the receipt for the exact commit it's been given.",
					},
					{
						kind: "excerpt",
						source: "AGENTS.md",
						text: "No receipt for a SHA means that SHA is not verified; a dirty tree writes none.",
					},
					{
						kind: "p",
						text: "The developer's brief says what \"done\" means as copy-paste commands, and its report has a section called \"Could not verify\" that has to be filled in honestly.",
					},
					{
						kind: "excerpt",
						source: ".agents/agents/developer.md",
						text: "Never claim a pass you did not see.",
					},
				],
			},
			{
				heading: "Code review",
				blocks: [
					{
						kind: "p",
						text: "The reviewer's skill file is blunt on purpose. Precedent isn't an excuse, and every finding needs a file, a line and evidence.",
					},
					{
						kind: "excerpt",
						source: ".agents/skills/code-review/SKILL.md",
						text: "\"It's done this way elsewhere in the codebase\" is never a reason to leave a problem unfixed in new code.",
					},
					{
						kind: "p",
						text: "The same file tells the reviewer to check claims against the library's real source. One earlier diagnosis, a supposed duplicate header in Ktor, turned out not to exist in the version we use, and it was only caught by reading Ktor's code instead of trusting the write-up.",
					},
				],
			},
			{
				heading: "What I still decide",
				blocks: [
					{
						kind: "list",
						items: [
							"**Merging.** The PM is told never to approve a review and never to merge. It reports that a PR is ready and stops.",
							"**The database.** Agents write migrations as SQL files and hand them over. They never run them, not even locally, and they never touch production.",
							"**The design system.** Changes to the shared UI module need the PM to justify them, and a database schema change needs my explicit yes.",
							"**Pushing back.** If my own request conflicts with the rules, the agent has to stop and say so before doing it. I can still say yes, and it gets flagged afterwards.",
							"**Releases.** Publishing a GitHub Release is the deploy, and I'm the one who presses it.",
						],
					},
					{
						kind: "excerpt",
						source: ".agents/skills/feature-squad-workflow/SKILL.md",
						text: "Never submit a review as `APPROVE` and never merge.",
					},
				],
			},
			{
				heading: "How it holds up",
				blocks: [
					{
						kind: "p",
						text: "A fresh agent has no memory of the last session, so everything it needs has to be in a file. That forces the rules to be written down and kept current. When a review or I correct something, the fix goes into the skill or agent file that should have prevented it, in the same PR, so the next session doesn't repeat it.",
					},
					{
						kind: "p",
						text: "The other big one is keeping the builder and the reviewer apart. The reviewer works from the diff and the receipt, not from the developer's own account of it.",
					},
					{
						kind: "p",
						text: "It's slower than prompting one agent, and QA is a bottleneck, because the live-app tooling is tied to one checkout and only one branch can be tested at a time. The tools are also flaky in ways we've had to write down. The QA skill warns that the screenshot tool has repeatedly captured the wrong window, so the accessibility tree is treated as the main evidence and screenshots as supporting.",
					},
				],
			},
			{
				heading: "The same approach at work",
				blocks: [
					{
						kind: "p",
						text: "At Ampol I led a rebuild of the iOS and Android apps as one React Native and TypeScript app, using the same approach. We spent about four weeks on foundations and tooling, then about six weeks rebuilding with three other developers. It's production ready and not yet released.",
					},
				],
			},
		],
	},
];
