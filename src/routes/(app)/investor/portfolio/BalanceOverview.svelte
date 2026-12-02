<script lang="ts">
	import { formatMoney, formatPercent } from '#lib/format.ts';
	import type { NetWorth } from '#lib/stubs/portfolio.ts';

	// Figma: `Section - Balance overview` (40:182), without the range buttons.
	let { netWorth }: { netWorth: NetWorth } = $props();
</script>

<header>
	<!-- Figma: `Button - Select balance view`. The menu options aren't drawn (open question 14). -->
	<button type="button" aria-haspopup="menu">Net worth [Chevron icon]</button>
	<p>{formatMoney(netWorth.total)} {netWorth.total.currency}</p>
	<p>
		{formatMoney(netWorth.change, { signed: true })}
		({formatPercent(netWorth.changePercent, { signed: true })}) [Range label, e.g. past month]
	</p>
</header>

<figure>
	<div>[Net worth performance chart: {netWorth.points.length} points]</div>
	<figcaption>Net worth performance, {netWorth.range}</figcaption>
</figure>
