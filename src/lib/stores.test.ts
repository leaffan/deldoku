import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const PRODUCTION_URL = 'https://example.org/deldoku/';
const TEST_URL = 'https://example.org/deldoku_tst/';
const AUTH = { userId: 'u_0123456789abcdef', token: 'secret' };

// Both instances share the origin, so they see the same localStorage
let storage: Map<string, string>;

/** Load the stores module fresh, as if the page at `url` was opened. */
async function openInstance(url: string) {
	vi.resetModules();
	vi.stubGlobal('window', { location: { href: url } });
	return (await import('./stores')).statsStore;
}

function stubFetch(status: number, body: unknown) {
	const fetchMock = vi.fn(async () => new Response(JSON.stringify(body), { status }));
	vi.stubGlobal('fetch', fetchMock);
	return fetchMock;
}

beforeEach(() => {
	storage = new Map();
	vi.stubGlobal('localStorage', {
		getItem: (key: string) => storage.get(key) ?? null,
		setItem: (key: string, value: string) => storage.set(key, value),
		removeItem: (key: string) => storage.delete(key)
	});
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('login per instance', () => {
	it.each([
		['production', PRODUCTION_URL, 'del_doku_auth'],
		['the test instance', TEST_URL, 'del_doku_auth_tst']
	])('stores a new login of %s under its own key', async (_name, url, key) => {
		stubFetch(200, { ...AUTH, stats: {}, game: {} });
		const statsStore = await openInstance(url);
		await statsStore.submitGame('2030-06-15', {});
		expect([...storage]).toEqual([[key, JSON.stringify(AUTH)]]);
	});

	it('neither uses nor removes the production login on the test instance', async () => {
		storage.set('del_doku_auth', JSON.stringify(AUTH));
		const fetchMock = stubFetch(401, { error: 'invalid credentials' });
		const statsStore = await openInstance(TEST_URL);
		await statsStore.init();
		expect(fetchMock).not.toHaveBeenCalled();
		expect(storage.get('del_doku_auth')).toBe(JSON.stringify(AUTH));
	});

	it('discards only its own login if the test server does not know it', async () => {
		storage.set('del_doku_auth', JSON.stringify(AUTH));
		storage.set('del_doku_auth_tst', JSON.stringify(AUTH));
		stubFetch(401, { error: 'invalid credentials' });
		const statsStore = await openInstance(TEST_URL);
		await statsStore.init();
		expect([...storage.keys()]).toEqual(['del_doku_auth']);
	});
});
