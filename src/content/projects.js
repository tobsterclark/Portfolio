/**
 * Projects shown in the Projects section, in this order (featured first, then shorts).
 * To add a project, add one object to `featured` or `shorts`:
 *   id         used in the URL: /projects/<id>
 *   name, blurb, stack (tags), links [{ label, href }], sourceNote (optional)
 *   img        optional. Import a screenshot and set it here, and the card shows it
 *              in the left/right layout. Leave it out and the card is text only.
 *   sections   [{ heading, blocks }] for the full write-up. Block kinds:
 *              p, list, flow, log, facts, excerpt, figures (see src/components/Blocks.js).
 *              figures: { kind: "figures", items: [{ src, width, height, alt, caption }] }.
 *              Import the image from src/images; width and height are its pixel size.
 * Inline text supports `code`, **bold** and [label](https://url) only.
 */

import zxBefore from "../images/300zx-before.jpg";
import zxNow from "../images/300zx-now.jpg";
import haEnergy from "../images/homeassistant-energy.jpg";
import nsblGames from "../images/nsbl-games.jpg";
import nsblTeams from "../images/nsbl-teams.jpg";
import nsblManagement from "../images/nsbl-management.jpg";

const privateNote = "The source is private. I'm happy to share access on request.";

export const featured = [
	{
		id: "nsbl-manager",
		commands: ["nsbl", "nsbl-manager", "nsbl manager", "manager"],
		name: "NSBL Manager",
		blurb: "Admin software for the North Shore Basketball League. I've built it three times now, and the third is the one going to production.",
		stack: ["Kotlin Multiplatform", "Ktor", "PostgreSQL", "Docker", "TypeScript", "React", "Electron"],
		links: [{ label: "v2 source on GitHub", href: "https://github.com/tobsterclark/basketball-administrator" }],
		sourceNote: "The v3 source is private. I'm happy to share access on request.",
		sections: [
			{
				heading: "What it is",
				blocks: [
					{
						kind: "p",
						text: "NSBL Manager is the admin software for the North Shore Basketball League, a community league in Sydney. It keeps the players, teams, venues and fixtures, and it produces the scoresheets used at every game.",
					},
					{ kind: "p", text: "The owner uses it every week." },
					{
						kind: "figures",
						items: [
							{
								src: nsblGames,
								width: 1600,
								height: 1000,
								alt: "The Games screen of NSBL Manager: a grid of weeks and time slots with a pair of team dropdowns in each court column",
								caption: "Setting up a season's games: courts across the top, time slots down the side.",
							},
						],
					},
					{
						kind: "figures",
						items: [
							{
								src: nsblTeams,
								width: 1600,
								height: 1000,
								alt: "The Players and Teams screen of NSBL Manager: a table of teams with their division, age group and number of players",
								caption: "Teams, with their division and age group.",
							},
							{
								src: nsblManagement,
								width: 1600,
								height: 1000,
								alt: "The Management screen of NSBL Manager: lists of seasons, age groups and venues, each with edit and delete buttons",
								caption: "Seasons, age groups and venues.",
							},
						],
					},
				],
			},
			{
				heading: "Why it exists",
				blocks: [
					{
						kind: "p",
						text: "I play, ref and coach at NSBL, so I saw this problem up close. The owner was spending hours every week copying teams and players into Excel scoresheets by hand. I built the first version to take that job off him.",
					},
				],
			},
			{
				heading: "The three versions",
				blocks: [
					{
						kind: "log",
						rows: [
							{
								tag: "DEAD",
								when: "v1",
								title: "Python script",
								text: "It scraped the league's Wix site and filled in the scoresheets. It broke when Wix changed its CORS policy.",
							},
							{
								tag: "LIVE",
								when: "v2, used weekly since 2024",
								title: "Electron desktop app",
								text: "Electron, React and TypeScript on the front. Firebase Cloud Functions behind it, with Prisma and PostgreSQL on Google Cloud. I also built a Next.js fixtures page that sits inside the league's website. I built this one with a mate. The owner has used it every week since 2024 and it works well for him, but it has a number of flaws that make his job harder than it should be.",
							},
							{
								tag: "BUILDING",
								when: "v3, started January 2026",
								title: "Kotlin Multiplatform rebuild",
								text: "A ground-up rebuild so desktop, Android and iOS share one codebase. It has a Ktor REST API, PostgreSQL, Docker, sign-in, telemetry, auto-update and a public site. A mate and I are building it together. It goes to the owner over the 2026/27 Christmas break.",
							},
							{
								tag: "NEXT",
								when: "after v3",
								title: "Live scoring on Android tablets",
								text: "Tablet apps so the scorers can enter games live, which means the paper scoresheets can go away.",
							},
						],
					},
				],
			},
			{
				heading: "How v3 works",
				blocks: [
					{
						kind: "p",
						text: "It's one monorepo. The apps, the server and the public site share code through a few common modules.",
					},
					{
						kind: "flow",
						steps: [
							{
								title: "Apps: Compose Multiplatform",
								text: "Desktop (Windows and macOS), Android and iOS share one set of screens written in Kotlin.",
							},
							{
								title: "Shared types",
								text: "One Kotlin module holds the request and response types. The apps and the server both import it, so they can't disagree about what a field is called.",
							},
							{
								title: "REST API: Ktor",
								text: "Versioned under `/api/v1`, with Swagger UI and a Bruno collection for manual testing. Times cross the API as UTC timestamps. The apps always show Sydney time.",
							},
							{
								title: "Sign-in: Google Identity Platform",
								text: "The app signs in and sends the ID token as a bearer token. The server verifies it, finds the user's row and role, and the role decides which routes they can use.",
							},
							{
								title: "Database: PostgreSQL",
								text: "Queries go through Exposed. Schema changes are hand-written SQL migrations, applied by hand.",
							},
							{
								title: "Deploy: Docker",
								text: "A merge to `main` that changes the server builds a new image. Staging runs on my homelab and picks the image up automatically.",
							},
						],
					},
					{
						kind: "p",
						text: "Runsheet PDFs are made on the server on request, one per venue, so the apps never need to know how a scoresheet is laid out. Desktop releases come from publishing a GitHub Release. CI builds the Windows and macOS installers and a manifest, and the app reads the manifest to update itself.",
					},
					{
						kind: "p",
						text: "Telemetry is OpenTelemetry sent to Google Cloud. One trace id links a screen being opened to the API call it made and the server work behind it. Request bodies are redacted before they're recorded.",
					},
					{
						kind: "p",
						text: "The public site is a separate read-only app on Kotlin/JS, served as static files and embedded in the league's Wix page in an iframe. It reads a key-protected part of the same API.",
					},
				],
			},
			{
				heading: "A detail I like: scores that don't flip back",
				blocks: [
					{
						kind: "p",
						text: "The old fixtures page had three caches that each refreshed on their own timer. A score could show up and then disappear again. In v3 there is no time-based cache on the data path.",
					},
					{
						kind: "p",
						text: "A one-row counter in Postgres goes up on every write, bumped by database triggers so no code path can forget. Each public request reads the counter and the data in the same snapshot, and the counter becomes the ETag. The browser revalidates every time and gets a cheap 304 when nothing changed. The page also refuses to show data older than data it has already shown, so a slow response can't overwrite a newer one.",
					},
				],
			},
			{
				heading: "What I did",
				blocks: [
					{
						kind: "p",
						text: "A mate and I split the work between us. I'm also the person closest to the users, because I play, ref and coach in the league and I talk to the owner about what he needs. I set up the agent workflow that lives in the repo, which I've written up in the article further down.",
					},
				],
			},
		],
	},
	{
		id: "zxkb",
		commands: ["300zx", "zx", "zxkb", "knowledge", "car"],
		name: "300ZX knowledge base",
		blurb: "An MCP server that lets an AI search my car's service manual, forum posts, photos and work log, and answer with the page it came from.",
		stack: ["Python", "MCP", "PostgreSQL + pgvector", "Docker", "Immich", "Claude"],
		links: [],
		sourceNote: privateNote,
		sections: [
			{
				heading: "What it is",
				blocks: [
					{
						kind: "p",
						text: "I ask Claude a question about my 1991 Nissan 300ZX from the garage, on my phone or laptop. Claude calls tools on my server that search the factory service manual, forum threads, my own photos and my own log of past work. The answer comes back with its source: the manual page, with the page image.",
					},
					{
						kind: "p",
						text: "It's built and running. Real chats in the Claude app go through it. The code is a Python package called `zxkb`, with 50 test files.",
					},
					{
						kind: "figures",
						items: [
							{ src: zxBefore, width: 1200, height: 900, alt: "Stripped 300ZX engine bay with the engine removed", caption: "May 2024: engine bay stripped, engine out." },
							{ src: zxNow, width: 1200, height: 900, alt: "300ZX engine bay with the engine fitted", caption: "June 2026: engine back in, bay repainted." },
						],
					},
				],
			},
			{
				heading: "Why it exists",
				blocks: [
					{
						kind: "p",
						text: "I bought the car over two years ago and it needed far more work than I expected. I welded in new floors and rebuilt the rest of it, and it drove for the first time late in 2026. Along the way I was looking things up constantly: torque figures, which of several similar connectors is the right one, how I fixed something three months ago.",
					},
					{
						kind: "p",
						text: "The manual is one 1,248 page PDF, and it's the US-market version. My car is a JDM one that was converted from auto to manual. I wanted to ask in plain words and get an answer that already accounts for that.",
					},
				],
			},
			{
				heading: "How it works",
				blocks: [
					{
						kind: "flow",
						steps: [
							{
								title: "Claude app",
								text: "A custom connector, one per car. The connection runs from Anthropic's servers to my homelab, so my phone's network doesn't matter.",
							},
							{
								title: "Cloudflare Tunnel and Access",
								text: "The only way in. No other ports are open. Access acts as the OAuth provider.",
							},
							{
								title: "MCP server (Python)",
								text: "Stateless, so every tool call is its own request and a restart never breaks a chat. Tools include `search_manual`, `lookup_spec`, `get_page`, `search_photos`, `search_history` and `log_session`.",
							},
							{
								title: "PostgreSQL with pgvector",
								text: "One schema per car, so one car's torque figure can never be served for another.",
							},
							{
								title: "Immich",
								text: "Self-hosted photo library. A worker captions new photos, groups them into work sessions and ties them to the manual page they show.",
							},
						],
					},
					{
						kind: "p",
						text: "Search runs two ways at once. An exact-word search catches part numbers and bolt names, and a vector search catches meaning. The results are merged, then a small cross-encoder model re-scores them on the CPU. If the best score is below a floor it returns nothing rather than a weak match.",
					},
					{
						kind: "p",
						text: "Ingesting the manual is one idempotent command. Each page becomes an image plus its text layer, and a vision pass through headless Claude writes a summary, the components shown and any spec tables.",
					},
				],
			},
			{
				heading: "Torque figures need care",
				blocks: [
					{
						kind: "p",
						text: "The manual prints torque as N-m, kg-m and ft-lb. The OCR text layer often drops the first number, so the crank pulley bolt reads as `(22 - 24, 159 - 174)`. That's roughly a tenth of the real figure if you take it as N-m.",
					},
					{
						kind: "p",
						text: "So spec rows are read from the page image, never the text. Every figure is cross-checked, metric against imperial. If the two disagree, the value is dropped and the raw text kept, rather than guessing which one is right.",
					},
				],
			},
			{
				heading: "Where it is today",
				blocks: [
					{
						kind: "facts",
						rows: [
							{ label: "Corpus (9 Oct 2026)", value: "4,885 pages from 1,929 sources, 1,856 spec rows, 1,561 photos in 231 work sessions" },
							{ label: "Retrieval", value: "recall@5 of 0.81 on 119 manual questions I use as a regression set" },
							{ label: "Second car", value: "My MX-5 runs on the same server with its data kept fully apart" },
							{ label: "Built", value: "First commit 27 September 2026. Most of it landed in the two weeks after, using agents" },
						],
					},
					{
						kind: "p",
						text: "The numbers come from the repo's own baselines file, where I record each measurement with its date. The plan file lists what's still wrong, such as photos that don't always link to the right manual page.",
					},
				],
			},
			{
				heading: "What I did",
				blocks: [
					{
						kind: "p",
						text: "I designed it, set the rules the agents work to, review what they build and decide what to measure. Every correction I give ends up as a one-line rule in a learnings file so the next agent doesn't repeat it.",
					},
				],
			},
		],
	},
];

export const shorts = [
	{
		id: "hsc-buddy",
		commands: ["hsc", "hsc-buddy", "hscbuddy", "hsc buddy"],
		name: "HSC Buddy",
		blurb: "A site where HSC students could practise with a large library of past questions instead of the one or two papers their school hands out.",
		stack: ["React", "TypeScript", "Tailwind", "Firebase", "Algolia", "Python", "pdfkit"],
		links: [],
		sourceNote: privateNote,
		sections: [
			{
				heading: "What it is",
				blocks: [
					{
						kind: "p",
						text: "It started as a repository of past papers and grew into a question bank. Students could browse papers by subject and year, search for questions across every year, and build their own worksheet as a PDF. I worked on it with a small team during 2022 and 2023.",
					},
					{
						kind: "p",
						text: "A Python extractor scraped the past papers from NESA and pulled out individual questions and answers, multiple choice and short answer. It ran with several threads, had unit tests, and uploaded to Firestore. A React and TypeScript app with Firebase sign-in sat on top, with search through Algolia. Cloud Functions on Express made the worksheet PDFs with pdfkit, reported progress through the Realtime Database, and kept the search index in sync with Firestore triggers.",
					},
					{
						kind: "p",
						text: "I worked across all three parts: the frontend, the functions API and the scraper.",
					},
				],
			},
		],
	},
	{
		id: "homelab",
		commands: ["homelab", "lab", "home", "homeassistant", "home assistant", "linux"],
		name: "Home lab and Home Assistant",
		blurb: "A Linux server at home that runs my side projects, and a Home Assistant setup that runs the house.",
		stack: ["Linux", "Docker Compose", "Cloudflare Tunnel", "Postgres", "Home Assistant", "ESPHome"],
		links: [{ label: "Home Assistant config on GitHub", href: "https://github.com/tobsterclark/homeassistant" }],
		sections: [
			{
				heading: "The server",
				blocks: [
					{
						kind: "p",
						text: "It's a Linux box running a handful of Docker Compose stacks. NSBL Manager's staging server and database, the 300ZX knowledge base and Immich for my photos all live on it. I spend a fair bit of time in a shell on it, using `docker compose`, `journalctl` and a few shell scripts.",
					},
					{
						kind: "list",
						items: [
							"Cloudflare Tunnel is the only way in to the knowledge base and Immich. There are no other open ports, and Cloudflare Access sits in front of each hostname.",
							"The NSBL staging image is pulled automatically by Watchtower when a merge to `main` publishes a new one.",
							"Staging secrets live in GCP Secret Manager. A small POSIX shell script pulls them into an env file by running `gcloud` in a throwaway container, and it refuses to run if a key file is missing or a secret contains a newline.",
							"The knowledge base's Postgres is dumped nightly to a NAS, keeping 7 daily, 4 weekly and 6 monthly copies.",
						],
					},
				],
			},
			{
				heading: "Home Assistant",
				blocks: [
					{
						kind: "p",
						text: "The whole config is in git. The devices I built myself run ESPHome on ESP8266 boards that I flash over the air.",
					},
					{
						kind: "list",
						items: [
							"Garage door: two reed switches report open and closed, a third sensor detects it moving, and a template cover turns that into one sensible door entity.",
							"Pool heater: a relay on an ESP board. An automation turns the heater on when the house is exporting solar power, with an override switch to force it on or off.",
							"Solar: the inverter's data comes in over Modbus. The energy dashboard started from a community config, which I've credited in the repo, and I added my own tariffs.",
						],
					},
					{
						kind: "figures",
						items: [{ src: haEnergy, width: 800, height: 500, alt: "Home Assistant energy dashboard with solar and grid charts", caption: "Home Assistant's energy dashboard: solar, grid and house use over one day." }],
					},
				],
			},
		],
	},
];
