<script lang="ts">
	import { formatMoney } from '#lib/format.ts';
	import type { InvestmentSummary } from '#lib/stubs/investments.ts';

	// Figma: `Section - Investment summary` (42:187), three stat cards.
	let { summary }: { summary: InvestmentSummary } = $props();
</script>

<dl>
	<div>
		<dt>Total Net Investments</dt>
		<dd>{formatMoney(summary.totalNetInvestments)}</dd>
	</div>
	<div>
		<dt>Avg. ticket</dt>
		<dd>{formatMoney(summary.averageTicket)}</dd>
	</div>
	<div>
		<dt>Pending Deployment</dt>
		<dd>{formatMoney(summary.pendingDeployment)}</dd>
	</div>
</dl>

<style>
	dl {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 16px;
	}
</style>
