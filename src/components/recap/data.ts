/**
 * Everything the 2026 recap claims, counted once on 2027-01-01. The year is
 * over, so this is a fixed record rather than a live query.
 *
 * - commits:  `git log origin/master --no-merges`, by author date. Merge
 *             commits are left out, bot commits are included.
 * - releases: GitHub releases, by `published_at` (UTC).
 * - stars:    GitHub stargazers, by `starred_at` (UTC). People who removed
 *             their star are not in this list.
 * - components: folders under `registry/sonaui` at the last commit of 2025,
 *             and `registry:ui` items in registry.json at v3.0.0.
 * - Vercel:   https://vercel.com/blog/vercel-open-source-program-summer-2026-cohort
 */

export const RECAP_PATH = "/2026";
export const RECAP_URL = "https://sonaui.com/2026";
export const VERCEL_COHORT_URL =
  "https://vercel.com/blog/vercel-open-source-program-summer-2026-cohort";

export const DAYS_IN_YEAR = 365;
export const STARS_BEFORE_2026 = 13;

const commitsByDate: Record<string, number> = {
  "01-12": 4,
  "01-13": 4,
  "01-16": 1,
  "01-19": 5,
  "02-01": 13,
  "02-02": 6,
  "02-03": 8,
  "02-04": 1,
  "02-05": 5,
  "02-06": 1,
  "02-07": 7,
  "02-09": 2,
  "06-17": 3,
  "06-18": 1,
  "07-03": 1,
  "07-04": 3,
  "07-05": 1,
  "07-06": 2,
  "07-09": 3,
  "07-10": 1,
  "07-11": 3,
  "07-12": 4,
  "07-14": 3,
  "07-23": 4,
  "07-24": 4,
  "07-26": 2,
  "07-27": 7,
  "07-28": 1,
  "07-30": 4,
  "08-01": 1,
  "08-02": 4,
  "08-10": 2,
  "08-23": 1,
  "08-29": 1,
  "08-30": 16,
  "08-31": 5,
  "09-02": 14,
  "09-03": 11,
  "09-04": 15,
  "09-05": 27,
  "09-06": 3,
  "09-12": 1,
  "09-13": 7,
  "09-15": 5,
  "09-29": 5,
  "10-06": 1,
  "10-08": 1,
  "11-26": 1,
  "11-29": 21,
  "11-30": 75,
  "12-01": 1,
  "12-03": 2,
  "12-14": 13,
};

const starsByDate: Record<string, number> = {
  "01-04": 2,
  "02-15": 2,
  "04-01": 1,
  "07-16": 1,
  "08-03": 1,
  "08-04": 1,
  "08-16": 1,
  "08-20": 1,
  "08-22": 1,
  "08-30": 1,
  "08-31": 6,
  "09-01": 3,
  "09-02": 1,
  "09-03": 36,
  "09-04": 15,
  "09-05": 8,
  "09-06": 1,
  "09-07": 3,
  "09-09": 1,
  "09-11": 2,
  "09-12": 2,
  "09-13": 2,
  "09-14": 3,
  "09-15": 2,
  "09-16": 2,
  "09-26": 1,
  "10-06": 1,
  "11-08": 1,
  "11-27": 1,
  "12-09": 1,
};

const releasesByDate: Record<string, number> = {
  "02-04": 1,
  "02-07": 2,
  "02-09": 1,
  "07-03": 1,
  "07-06": 1,
  "07-27": 4,
  "07-30": 1,
  "08-02": 1,
  "08-30": 5,
  "08-31": 2,
  "09-02": 4,
  "09-03": 4,
  "09-04": 4,
  "09-06": 1,
  "09-13": 1,
  "09-15": 2,
  "09-29": 1,
  "12-14": 1,
};

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const MONTH_LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Day of year (0-based) on which each month starts. */
export const MONTH_STARTS = MONTH_LENGTHS.map((_, month) =>
  MONTH_LENGTHS.slice(0, month).reduce((sum, length) => sum + length, 0),
);

/** "09-03" to a 0-based day of the year. */
export function dayOfYear(date: string) {
  const [month, day] = date.split("-").map(Number);
  return MONTH_STARTS[month - 1] + day - 1;
}

export function monthOfDay(day: number) {
  let month = 11;
  while (month > 0 && MONTH_STARTS[month] > day) month -= 1;
  return month;
}

/** A 0-based day of the year to "Sep 3". */
export function formatDay(day: number) {
  const month = monthOfDay(day);
  return `${MONTHS[month].slice(0, 3)} ${day - MONTH_STARTS[month] + 1}`;
}

function toDays(byDate: Record<string, number>) {
  const days = Array.from({ length: DAYS_IN_YEAR }, () => 0);
  for (const [date, count] of Object.entries(byDate)) {
    days[dayOfYear(date)] = count;
  }
  return days;
}

function runningTotal(days: number[], start = 0) {
  let total = start;
  return days.map((count) => {
    total += count;
    return total;
  });
}

function byMonth(days: number[]) {
  const months = Array.from({ length: 12 }, () => 0);
  for (const [day, count] of days.entries()) months[monthOfDay(day)] += count;
  return months;
}

export const commits = toDays(commitsByDate);
export const stars = toDays(starsByDate);
export const releases = toDays(releasesByDate);

export const commitsSoFar = runningTotal(commits);
export const starsSoFar = runningTotal(stars, STARS_BEFORE_2026);
export const releasesSoFar = runningTotal(releases);

export const monthly = {
  commits: byMonth(commits),
  stars: byMonth(stars),
  releases: byMonth(releases),
};

export const totals = {
  commits: commitsSoFar[DAYS_IN_YEAR - 1],
  releases: releasesSoFar[DAYS_IN_YEAR - 1],
  stars: starsSoFar[DAYS_IN_YEAR - 1],
  newStars: starsSoFar[DAYS_IN_YEAR - 1] - STARS_BEFORE_2026,
  componentsBefore: 10,
  components: 37,
};

/** What was going on, shown from that day until the next entry. */
export const chapters: { day: number; text: string }[] = [
  {
    day: 0,
    text: "The year opens with 13 stars and ten components.",
  },
  {
    day: dayOfYear("02-04"),
    text: "Four releases go out in six days.",
  },
  {
    day: dayOfYear("02-11"),
    text: "Then nothing ships for 144 days.",
  },
  {
    day: dayOfYear("07-03"),
    text: "v2.13.0 ends the silence.",
  },
  {
    day: dayOfYear("07-27"),
    text: "Four releases in a single day.",
  },
  {
    day: dayOfYear("08-30"),
    text: "Five more in a day, and people start to notice.",
  },
  {
    day: dayOfYear("09-03"),
    text: "36 people star the repo in one day.",
  },
  {
    day: dayOfYear("09-28"),
    text: "Vercel announces its Summer 2026 open source cohort. Sona UI is in it.",
  },
  {
    day: dayOfYear("11-29"),
    text: "A full review of the library: 75 commits on November 30.",
  },
  {
    day: dayOfYear("12-14"),
    text: "v3.0.0 ships.",
  },
];

/** The library as of v3.0.0. `isNew` marks what was not there in 2025. */
export const library: { name: string; isNew: boolean }[] = [
  { name: "Accordion", isNew: false },
  { name: "Animated Dialog", isNew: true },
  { name: "Animated Dropdown", isNew: true },
  { name: "Animated Switch", isNew: true },
  { name: "Animated Tabs", isNew: true },
  { name: "Avatar Showcase", isNew: true },
  { name: "Bubble Up Button", isNew: false },
  { name: "Button", isNew: true },
  { name: "Circular Card Marquee", isNew: true },
  { name: "Circular Context Menu", isNew: true },
  { name: "Code Block", isNew: true },
  { name: "Depth Tiles", isNew: true },
  { name: "Dot Orbit Shader", isNew: true },
  { name: "Expandable Tabs", isNew: false },
  { name: "Expanding Action", isNew: true },
  { name: "Floating Viewer", isNew: true },
  { name: "Fluid Slider", isNew: true },
  { name: "Fluid Tabs", isNew: true },
  { name: "Fluid Tooltip", isNew: true },
  { name: "Hold To Delete Button", isNew: true },
  { name: "Image Trail", isNew: true },
  { name: "Lightbox", isNew: true },
  { name: "Link Preview", isNew: false },
  { name: "Magnetic", isNew: false },
  { name: "Marquee", isNew: false },
  { name: "Mesh Gradient Shader", isNew: true },
  { name: "Morph Surface", isNew: true },
  { name: "Physics Scene", isNew: true },
  { name: "Ripple Button", isNew: false },
  { name: "Search Select", isNew: true },
  { name: "Section Rail", isNew: true },
  { name: "Smart Overflow", isNew: true },
  { name: "Spinning Text", isNew: false },
  { name: "Split Text", isNew: true },
  { name: "Spotlight Card", isNew: true },
  { name: "Stagger Text", isNew: false },
  { name: "Swipe Action Row", isNew: true },
];
