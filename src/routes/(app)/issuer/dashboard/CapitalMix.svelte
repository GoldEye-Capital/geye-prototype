<script lang="ts">
	import { formatPercent, formatShortDate } from '#lib/format.ts';
	import type { CapitalMix } from '#lib/stubs/dashboard.ts';

	// Figma: `Capital mix` (65:285): rings plus three segment buttons. What a
	// segment button does isn't drawn (open question 25).
	let { mix }: { mix: CapitalMix } = $props();
</script>

<figure>
	<div>[Distribution cycle rings chart]</div>
	<figcaption>Capital mix</figcaption>
</figure>
<ul>
	<li><button type="button">Raise to target {formatPercent(mix.raiseToTargetPercent)}</button></li>
	<li>
		<button type="button">
			Next payout ({formatShortDate(mix.nextPayoutDate)}) {formatPercent(mix.nextPayoutPercent)}
		</button>
	</li>
	<li><button type="button">Investment fill {formatPercent(mix.investmentFillPercent)}</button></li>
</ul>
