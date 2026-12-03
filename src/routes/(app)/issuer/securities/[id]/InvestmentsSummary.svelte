<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { InvestmentsSummary } from '#lib/stubs/securities.ts';

	// Figma: `Investments summary` (172:483): a raise progress bar and four figures.
	let { summary }: { summary: InvestmentsSummary } = $props();
</script>

<label>
	[Raise progress]
	<progress max={summary.raiseTarget.amount} value={summary.capitalRaised.amount}></progress>
</label>
<dl>
	<div>
		<dt>Investor count</dt>
		<dd>{formatNumber(summary.investorCount)}</dd>
	</div>
	<div>
		<dt>Capital raised</dt>
		<dd>{formatMoney(summary.capitalRaised)}</dd>
	</div>
	<div>
		<dt>
			Raise target
			<button type="button" aria-label="Maximum capital available at the authorized unit supply.">
				[?]
			</button>
		</dt>
		<dd>{formatMoney(summary.raiseTarget)}</dd>
	</div>
	<div>
		<dt>Remaining</dt>
		<dd>{formatMoney(summary.remaining)}</dd>
	</div>
</dl>

<style>
	dl {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}
</style>
