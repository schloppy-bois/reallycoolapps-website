// The published apps. Every fact here comes from the app's own privacy policy,
// support page or App Store listing; nothing is written for marketing alone.

export interface Screen {
	file: string; // file name inside src/assets/screens/<slug>/
	alt: string;
}

export interface App {
	slug: string;
	name: string;
	tagline: string;
	appStoreId: string;
	facts: string[];
	/** accent/deep are text-safe on paper; card is the colour of the app's card. */
	colour: { accent: string; deep: string; tint: string; card: string };
	screens: Screen[];
	sampleData?: boolean;
	links: { support: string; privacy: string; terms?: string };
}

export const appStoreUrl = (app: App) =>
	`https://apps.apple.com/app/id${app.appStoreId}`;

export const apps: App[] = [
	{
		slug: "pedometer-pro",
		name: "Pedometer Pro",
		tagline: "Steps, goals and streaks on iPhone and Apple Watch.",
		appStoreId: "6813226288",
		facts: [
			"iPhone and Apple Watch, iOS 18 or later",
			"Your activity stays on your devices",
			"No account, no ads; usage stats only if you opt in",
		],
		colour: { accent: "#2347d6", deep: "#142a7a", tint: "#e4e9fb", card: "#2347d6" },
		screens: [
			{
				file: "01-steps.png",
				alt: "Pedometer Pro Steps tab: a full green ring at 5,000 steps with distance, floors and calories, above a week of daily step bars with goal checkmarks.",
			},
			{
				file: "02-month.png",
				alt: "Pedometer Pro Month view: 30 days of step bars against the daily goal line, with streaks marked above them.",
			},
			{
				file: "03-badges.png",
				alt: "Pedometer Pro Badges: a 4-day current streak, a best of 60 days, and streak badges for 3, 7, 15 and 30 days unlocked.",
			},
		],
		links: { support: "/pedometer-pro/support/", privacy: "/pedometer-pro/privacy/" },
	},
	{
		slug: "groom-room",
		name: "Groom Room",
		tagline: "An appointment book for dog groomers.",
		appStoreId: "6822161878",
		facts: [
			"iPhone, iOS 26 or later",
			"Records stay on your iPhone and in your own iCloud",
			"No account, no ads, no tracking",
		],
		colour: { accent: "#4d7a5c", deep: "#2f5240", tint: "#e3ece5", card: "#5e8b6d" },
		screens: [
			{
				file: "01-home.png",
				alt: "Groom Room home screen: the next appointment, Taco at 11:45, follow-up and unpaid counts, and today's five appointments with paid tags.",
			},
			{
				file: "02-calendar-week.png",
				alt: "Groom Room week calendar: each day's dog count, booked hours and a load bar.",
			},
			{
				file: "03-appointment.png",
				alt: "A Groom Room appointment for Taco with the owner's name, a nail-trim note, Text and Call buttons, and Complete and Mark Paid.",
			},
			{
				file: "04-dog.png",
				alt: "Groom Room dog page for Biscuit, a Cavapoo: owner details, a gate-code note and the next appointment.",
			},
		],
		links: { support: "/groom-room/support/", privacy: "/groom-room/privacy/" },
	},
	{
		slug: "health-from-home",
		name: "Health from Home",
		tagline: "Short movement breaks while you work from home.",
		appStoreId: "6829136339",
		facts: [
			"iPhone, iOS 26 or later",
			"Everything stays on your iPhone",
			"No account, no ads, no tracking",
		],
		colour: { accent: "#5b43d6", deep: "#3a2a8c", tint: "#ebe7fc", card: "#7058e3" },
		screens: [
			{
				file: "01-typical-home.png",
				alt: "Health from Home home screen: 2 of 5 breaks done today, 21.5 minutes moved this week, and a weekly score of 343 points.",
			},
			{
				file: "03-session-wall-pushups.png",
				alt: "A wall push-ups break in progress with 52 seconds left and step-by-step instructions.",
			},
			{
				file: "05-detail-march.png",
				alt: "The March in place movement: two minutes, three steps, and a Start button.",
			},
			{
				file: "06-typical-progress.png",
				alt: "Progress screen: a weekly score of 343 and a bar chart of breaks taken Monday to Friday.",
			},
		],
		links: { support: "/health-from-home/support/", privacy: "/health-from-home/privacy/", terms: "/health-from-home/terms/" },
	},
	{
		slug: "habitflow",
		name: "HabitFlow",
		tagline:
			"Habits that track themselves, from Health, motion and Screen Time.",
		appStoreId: "6822126752",
		facts: [
			"iPhone, iOS 18 or later",
			"Habit data stays on your iPhone",
			"No account, no ads, no analytics",
		],
		colour: { accent: "#16804f", deep: "#0f5e3a", tint: "#e1f1e8", card: "#1e8a58" },
		sampleData: true,
		screens: [
			{
				file: "01-today.png",
				alt: "HabitFlow Today screen: habits such as Run 3 miles and Heart rate before noon checked off automatically, with streaks.",
			},
			{
				file: "02-month.png",
				alt: "HabitFlow monthly tracker: a calendar grid for each habit with completion rates.",
			},
			{
				file: "03-year.png",
				alt: "HabitFlow yearly view: a year of completed days for six habits.",
			},
		],
		links: { support: "/habitflow/support/", privacy: "/habitflow/privacy/" },
	},
];
