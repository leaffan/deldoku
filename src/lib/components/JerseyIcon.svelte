<script lang="ts">
	interface Props {
		number: number;
		label: string;
	}

	let { number, label }: Props = $props();
</script>

<svg viewBox="0 0 60 80" width="42" height="56" role="img" aria-label={label}>
	<title>{label}</title>
	<rect width="60" height="80" rx="6" fill="#4075a6" />
	<rect x="7" y="7" width="46" height="66" rx="2" fill="#fff" />
	<!-- The digits are 0.76em high, so this baseline centers them vertically -->
	<text x="30" y="55.2" fill="#4075a6" font-size="40" text-anchor="middle">{number}</text>
</svg>

<style>
	/* Contains only the digits 0-9; license: src/lib/fonts/aurach-heavy-LICENSE.txt */
	@font-face {
		font-family: 'Aurach Heavy';
		src: url('../fonts/aurach-heavy-digits.woff2') format('woff2');
	}

	text {
		font-family: 'Aurach Heavy', sans-serif;
		font-weight: normal;
	}
</style>
