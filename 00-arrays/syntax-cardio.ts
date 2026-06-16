/**
 * Extra cardio — 10 exercises from ideas.md
 *
 * Two from each band: easy (sum, unique), medium (sort titles, chunk),
 * harder (running total, top N), hard (inverted index, group states).
 * Plus: partition + find by id (ideas #9 and #4) to reach 10.
 */


// ─── Testing ───
export function lowercaseHello(name: string) {
  const normalized = name.toLowerCase().trim();
	return normalized ? `hello ${normalized}` : `hello`;
}
// ─── Easy ───

/** Sum an array of numbers. */
export function sum(numbers: number[]): number {
	return numbers.reduce((accum, currentValue) => (accum += currentValue), 0);
}

/** Remove duplicates, keep first occurrence order (use strict equality). */
export function unique<T>(items: T[]): T[] {
  const sanitized = new Set(items);
	return [...sanitized];
}

/** Split into elements that satisfy `pred` vs those that do not (original relative order preserved in each bucket). */
export function partition<T>(arr: T[], pred: (value: T) => boolean): { pass: T[]; fail: T[] } {
	const partitionObj: { pass: T[]; fail: T[] } = { pass: [], fail: [] };
	for (let item of arr) {
		if (pred(item)) {
			partitionObj.pass.push(item);
		} else {
			partitionObj.fail.push(item);
		}
	}
	return partitionObj;
}

export type User = { id: string; name: string };

/** Return the user’s `name` for `id`, or `null` if not found. */
export function findNameById(users: User[], id: string): string | null {
  const user = users.find((user) => user.id === id);
	return user ? user.name : null;
}

// ─── Medium ───

/**
 * Sort movie titles as if leading "The ", "A ", or "An " were not present.
 * Compare the remainder (case-sensitive OK; tests use consistent casing).
 */
export function sortTitlesIgnoringArticles(titles: string[]): string[] {
	const stripArticle = (title: string) => title.replace(/^(the|a|an)\s+/i, '');

	return [...titles].sort((a, b) =>
		stripArticle(a).localeCompare(stripArticle(b)),
	);
}

/** Split `arr` into consecutive chunks of length `size` (last chunk may be shorter). Assume `size > 0`. */
export function chunk<T>(arr: T[], size: number): T[][] {
  const result = [];

	for (let [idx] of arr.entries()) {
		if (idx % size === 0) {
			result.push(arr.slice(idx, idx + size));
		}
	}

	return result;
}

// ─── Harder ───

/** Cumulative sum at each step. */
export function runningTotal(values: number[]): number[] {
  console.log('What is values', values);
	return values.reduce((accum, value) => {
		return (accum += value);
	}, 0);
}

export type ScoreRow = { studentId: string; subject: string; score: number };

/**
 * For each subject, take the top `n` scores (highest first). If fewer than `n` rows exist, return all.
 * Ties: stable by original order in the input array.
 */
export function topNPerSubject(rows: ScoreRow[], n: number): Record<string, { studentId: string; score: number }[]> {
  return {};
}

// ─── Hard ───

export type DocWords = { id: string; words: string[] };

/**
 * Word → sorted list of document ids that contain that word (each id once per word).
 */
export function invertedIndex(docs: DocWords[]): Record<string, string[]> {
  return {};
}

export type City = { name: string; state: string; population: number };

/**
 * States ordered by **total** population (descending). Each entry lists that state’s city **names**
 * sorted **alphabetically** (A→Z).
 */
export function groupStatesByPopulation(cities: City[]): { state: string; totalPopulation: number; cities: string[] }[] {
  return [];
}
