/**
 * Storyboardtober calendar data + reveal rules.
 *
 * ── how to add your stickers ────────────────────────────────────────────────
 *   drop the file in `static/` and point that day's `image` at it:
 *   `image: '/stickers/oct-07.webp'`
 *
 *   Every day is independent, so add them one at a time as you draw them. A day
 *   with `image: null` renders an empty slot until you fill it in.
 *
 *   NOTE: days 1-5 currently point at `cat.webp` as a stand-in because their
 *   stickers ship revealed — swap those for the real art before launch.
 *
 * NOTE: this file ships to the browser, so any path you fill in is readable in
 * the page source. That's fine for a "peek early" calendar. If you ever need
 * the unrevealed stickers to be genuinely unguessable, keep them outside
 * `static/` and serve them from a private bucket, or from a server route that
 * checks the current date before responding (see `isRevealed`).
 */

export const CALENDAR_YEAR = 2026;

/** 12 = December. `Date` months are 0-indexed, hence the -1 in `unlockDate`. */
export const CALENDAR_MONTH = 12;

export const MONTH_LABEL = 'December';

/** Day 1 ships already revealed; every later day unlocks at local midnight on its date. */
export const PREREVEALED_THROUGH = 1;

export interface StoryboardtoberDay {
	/** Day of December, 1-31. */
	day: number;
	/** Shown only once the day is revealed; locked days display '???' instead. */
	word: string;
	/** Path to this day's sticker, or `null` while you're still drawing it. */
	image: string | null;
}

export const storyboardtober: StoryboardtoberDay[] = [
	// day 1 ships already revealed, so it needs a real image right away
	{ day: 1, word: 'Gift', image: '/advent-stickers/gift.webp' },
	{ day: 2, word: 'Beverage', image: '/advent-stickers/beverage.webp' },
	{ day: 3, word: 'Stocking', image: '/advent-stickers/stocking.webp' },
	{ day: 4, word: 'Nom', image: '/advent-stickers/nom.webp' },
	{ day: 5, word: 'Slapstick', image: '/advent-stickers/slapstick.webp' },
	{ day: 6, word: 'Rudolph', image: '/advent-stickers/rudolph.webp' },
	{ day: 7, word: 'Bear', image: '/advent-stickers/bear.webp' },
	{ day: 8, word: 'Candle', image: '/advent-stickers/candle.webp' },
	{ day: 9, word: 'Deer', image: '/advent-stickers/deer.webp' },
	{ day: 10, word: 'Ornaments', image: '/advent-stickers/ornaments.webp' },
	{ day: 11, word: 'Santa Cat', image: '/advent-stickers/santa-cat.webp' },
	{ day: 12, word: 'Gingerbread Cookie', image: '/advent-stickers/gingerbread-cookie.webp' },
	{ day: 13, word: 'Snowman', image: '/advent-stickers/snowman.webp' },
	{ day: 14, word: 'What the Phoque', image: '/advent-stickers/what-the-phoque.webp' },
	{ day: 15, word: 'Winter Magic', image: '/advent-stickers/winter-magic.webp' },
	{ day: 16, word: 'Calming Sip', image: '/advent-stickers/calming-sip.webp' },
	{ day: 17, word: 'Fa La La La LA!', image: '/advent-stickers/fa-la-la-la-la.webp' },
	{ day: 18, word: 'Candy Cane', image: '/advent-stickers/candy-cane.webp' },
	{ day: 19, word: 'Letter', image: '/advent-stickers/letter.webp' },
	{ day: 20, word: 'Christmas Sweater', image: '/advent-stickers/christmas-sweater.webp' },
	{ day: 21, word: 'Heart Shaker', image: '/advent-stickers/heart-shaker.webp' },
	{ day: 22, word: 'Wreath', image: '/advent-stickers/wreath.webp' },
	{ day: 23, word: 'Tree', image: '/advent-stickers/tree.webp' },
	{ day: 24, word: 'Gingerbread Cookie V2', image: '/advent-stickers/gingerbread-cookie-V2.webp' },
	{ day: 25, word: 'Under The Mistletoe', image: '/advent-stickers/under-the-mistletoe.webp' },
	{ day: 26, word: 'Bear V2', image: '/advent-stickers/bear-V2.webp' },
	{ day: 27, word: 'Condensation', image: '/advent-stickers/condensation.webp' },
	{ day: 28, word: 'Polar Bear', image: '/advent-stickers/polar-bear.webp' },
	{ day: 29, word: 'Hat Club', image: '/advent-stickers/hat-club.webp' },
	{ day: 30, word: 'Jolly Blahaj', image: '/advent-stickers/blahaj.webp' },
	{ day: 31, word: 'Anticipation', image: '/advent-stickers/anticipation.webp' }
];

/** Sunday-first, to match `Date#getDay`. */
export const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

/** Empty cells before December 1st (Dec 1 2026 is a Tuesday → 2). */
export const LEADING_BLANKS = new Date(CALENDAR_YEAR, CALENDAR_MONTH - 1, 1).getDay();

/** Local midnight that a given day's sticker unlocks at. */
export function unlockDate(day: number): Date {
	return new Date(CALENDAR_YEAR, CALENDAR_MONTH - 1, day);
}

/** True once `now` has passed this day's unlock moment. Stays true forever after. */
export function isRevealed(entry: StoryboardtoberDay, now: Date): boolean {
	if (entry.day <= PREREVEALED_THROUGH) return true;
	return now.getTime() >= unlockDate(entry.day).getTime();
}

/**
 * The next moment at which a still-locked day flips to revealed, or `null` if
 * every day is already out. Used to schedule an exact timer instead of polling.
 */
export function nextReveal(now: Date): Date | null {
	for (const entry of storyboardtober) {
		if (isRevealed(entry, now)) continue;
		return unlockDate(entry.day);
	}
	return null;
}
