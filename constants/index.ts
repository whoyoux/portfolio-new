export const SITE_URL = "https://whxx.dev";

export const BIRTH_DATE = new Date("2004-04-15");

type Technologies =
	| "NextJS"
	| "TypeScript"
	| "React"
	| "Node.js"
	| "Prisma"
	| "Drizzle"
	| "PostgreSQL"
	| "MongoDB"
	| "TailwindCSS"
	| "Docker"
	| "AWS"
	| "Vercel"
	| "GitHub Actions"
	| "Jest"
	| "Cypress"
	| "GraphQL"
	| "Redis"
	| "Express.js"
	| "NestJS"
	| "tRPC"
	| "Stripe"
	| "shadcn-ui"
	| "OpenAI API"
	| "Vercel AI SDK"
	| "Zod"
	| "Swift"
	| "SwiftUI"
	| "AppKit"
	| "ScreenCaptureKit"
	| "IOKit"
	| "AVFoundation"
	| "Rust"
	| "GPUI"
	| "Electron"
	| "Effect"
	| "Vite"
	| "SQLite"
	| "OpenRouter"
	| "Expo"
	| "React Native"
	| "Hono"
	| "Cloudflare Workers";

export type ProjectCategory = "macos" | "apps" | "web";

export const PROJECT_CATEGORIES: { id: ProjectCategory; name: string }[] = [
	{ id: "macos", name: "macOS utility apps" },
	{ id: "apps", name: "Desktop & mobile apps" },
	{ id: "web", name: "Web apps" },
];

type Project = {
	id: string;
	/** Group on the home page, see `PROJECT_CATEGORIES`. */
	category: ProjectCategory;
	name: string;
	slug: string;
	/** One sentence; shown on the home page and used as the meta description. */
	tagline: string;
	technologies: Technologies[];
	/** Path relative to `assets/`, see `getAssetImage`. */
	hero: string;
	repo: string;
	/** Public URL, only when the project is still deployed. */
	live?: string;
};

export const PROJECTS: Project[] = [
	{
		id: "id_proj_better_files",
		category: "macos",
		name: "Better Files",
		slug: "better-files",
		tagline: "Native macOS file browser with tabs, two panes, previews and a file converter.",
		repo: "https://github.com/whoyoux/better-files",
		hero: "better-files/hero.webp",
		technologies: ["Rust", "GPUI", "GitHub Actions"],
	},
	{
		id: "id_proj_better_tabs",
		category: "macos",
		name: "Better Tabs",
		slug: "better-tabs",
		tagline: "⌘Tab for macOS that shows every window, like Alt+Tab on Windows.",
		repo: "https://github.com/whoyoux/better-tabs",
		hero: "better-tabs/hero.webp",
		technologies: ["Swift", "SwiftUI", "AppKit", "ScreenCaptureKit", "GitHub Actions"],
	},
	{
		id: "id_proj_better_stats",
		category: "macos",
		name: "Better Stats",
		slug: "better-stats",
		tagline: "Very light macOS menu bar app with live CPU, GPU, RAM, SSD, network and battery readings.",
		repo: "https://github.com/whoyoux/better-stats",
		hero: "better-stats/hero.webp",
		technologies: ["Swift", "SwiftUI", "AppKit", "IOKit", "GitHub Actions"],
	},
	{
		id: "id_proj_snapped",
		category: "macos",
		name: "Snapped",
		slug: "snapped",
		tagline: "macOS screenshots and screen recordings, straight to your folder and clipboard.",
		repo: "https://github.com/whoyoux/Snapped",
		hero: "snapped/hero.webp",
		technologies: [
			"Swift",
			"SwiftUI",
			"AppKit",
			"ScreenCaptureKit",
			"AVFoundation",
			"GitHub Actions",
		],
	},
	{
		id: "id_proj_awake",
		category: "macos",
		name: "Awake",
		slug: "awake",
		tagline: "macOS menu bar app that keeps your Mac and its display awake.",
		repo: "https://github.com/whoyoux/awake",
		hero: "awake/hero.webp",
		technologies: ["Swift", "SwiftUI"],
	},
	{
		id: "id_proj_better_code",
		category: "apps",
		name: "Better Code",
		slug: "better-code",
		tagline: "Desktop app that runs the coding agents on your machine behind one interface.",
		repo: "https://github.com/whoyoux/better-code",
		hero: "better-code/hero.webp",
		technologies: [
			"Electron",
			"React",
			"TypeScript",
			"Effect",
			"Vite",
			"TailwindCSS",
			"SQLite",
		],
	},
	{
		id: "id_proj_plantcare",
		category: "apps",
		name: "PlantCare",
		slug: "plantcare",
		tagline: "iOS app that identifies plants from a photo and reminds you to water them.",
		repo: "https://github.com/whoyoux/plantcare",
		live: "https://plantcare.whxx.dev",
		hero: "plantcare/hero.webp",
		technologies: [
			"Expo",
			"React Native",
			"TypeScript",
			"Hono",
			"Cloudflare Workers",
			"Drizzle",
			"PostgreSQL",
			"OpenRouter",
			"Zod",
		],
	},
	{
		id: "id_proj_quick_ask",
		category: "apps",
		name: "Quick Ask",
		slug: "quick-ask",
		tagline: "Hold a key, ask out loud, get an AI answer in a small desktop window.",
		repo: "https://github.com/whoyoux/quick-ask",
		hero: "quick-ask/hero.webp",
		technologies: [
			"Electron",
			"React",
			"TypeScript",
			"Vite",
			"TailwindCSS",
			"Drizzle",
			"SQLite",
			"OpenRouter",
		],
	},
	{
		id: "id_proj_1",
		category: "web",
		name: "AI Generator",
		slug: "ai-generator",
		tagline: "Images and voice-overs from a text prompt, paid with credits.",
		repo: "https://github.com/whoyoux/ai-image-generator",
		hero: "ai-generator/hero.webp",
		technologies: [
			"NextJS",
			"TypeScript",
			"Prisma",
			"TailwindCSS",
			"PostgreSQL",
			"Stripe",
			"OpenAI API",
			"Zod",
		],
	},
	{
		id: "id_proj_3",
		category: "web",
		name: "Ecommerce",
		slug: "ecommerce",
		tagline: "Online shop with cart, Stripe checkout, orders and an admin panel.",
		repo: "https://github.com/whoyoux/ecommerce",
		hero: "ecommerce/hero.webp",
		technologies: [
			"NextJS",
			"TypeScript",
			"Prisma",
			"TailwindCSS",
			"PostgreSQL",
			"Stripe",
			"Zod",
		],
	},
	{
		id: "id_proj_4",
		category: "web",
		name: "PureMinecraft",
		slug: "pureminecraft",
		tagline: "Paid whitelist for a Minecraft server, checked live by the server itself.",
		repo: "https://github.com/whoyoux/mc-payment-gateway",
		hero: "pureminecraft/hero.webp",
		technologies: [
			"NextJS",
			"TypeScript",
			"Prisma",
			"TailwindCSS",
			"PostgreSQL",
			"Stripe",
			"Zod",
		],
	},
	{
		id: "id_proj_6",
		category: "web",
		name: "SnapCal",
		slug: "snapcal",
		tagline: "Calories and macros from a photo of your meal.",
		repo: "https://github.com/whoyoux/snapcal",
		hero: "snapcal/hero.webp",
		technologies: [
			"NextJS",
			"TypeScript",
			"Prisma",
			"TailwindCSS",
			"PostgreSQL",
			"Zod",
			"shadcn-ui",
			"Vercel AI SDK",
			"OpenAI API",
		],
	},
];

export const MY_LINKS = [
	{
		id: "id_link_github",
		name: "GitHub",
		url: "https://github.com/whoyoux",
	},
	{
		id: "id_link_cv",
		name: "CV",
		url: "/cv.pdf",
	},
	{
		id: "id_link_email",
		name: "Email",
		url: "mailto:teczakm@gmail.com",
	},
];

export const MY_PACKAGES = [
	{
		id: "id_opensource_packages_dummyarray",
		name: "dummy-array",
		description: "A simple package for creating a dummy array.",
		url: "https://www.npmjs.com/package/dummy-array",
	},
	{
		id: "id_opensource_packages_@whoyoux/simple-logger",
		name: "@whoyoux/simple-logger",
		description: "A simple logger for logging messages to the console.",
		url: "https://www.npmjs.com/package/@whoyoux/simple-logger",
	}
];
