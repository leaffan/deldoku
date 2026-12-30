import { describe, expect, it } from 'vitest';
import { getJerseyNumber } from './jerseyNumber';

describe('getJerseyNumber', () => {
	it.each([
		['no_26', 26],
		['no_7', 7],
		['no_07', 7],
		['no_99', 99]
	])('reads the number from %s', (category, number) => {
		expect(getJerseyNumber(category)).toBe(number);
	});

	it.each(['NO', 'no', 'no_', 'no_100', 'no_goals', 'no_26_goals', '90s', 'repdigit_players'])(
		'ignores %s',
		(category) => {
			expect(getJerseyNumber(category)).toBeNull();
		}
	);
});
