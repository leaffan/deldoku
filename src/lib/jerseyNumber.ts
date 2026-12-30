// Jersey number of a category like "no_26"; null for all other categories
export function getJerseyNumber(category: string): number | null {
	const match = /^no_(\d{1,2})$/.exec(category);
	return match ? Number(match[1]) : null;
}
