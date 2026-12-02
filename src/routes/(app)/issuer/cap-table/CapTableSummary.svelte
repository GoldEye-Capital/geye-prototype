<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { CapTableSummary } from '#lib/stubs/cap-table.ts';
	import type { ChartType } from './ChartTypeToggle.svelte';

	// Figma: `Section - Cap table summary` (67:262). Figma shows the value above its
	// label; in the markup the label (dt) comes first, as `<dl>` requires.
	let { summary, chartType }: { summary: CapTableSummary; chartType: ChartType } = $props();
</script>

<div class="summary">
	<dl>
		<div>
			<dt>Shares issued</dt>
			<dd>{formatNumber(summary.sharesIssued)}</dd>
		</div>
		<div>
			<dt>Amount raised</dt>
			<dd>{formatMoney(summary.amountRaised)}</dd>
		</div>
	</dl>
	<figure>
		<div>[Shares issued {chartType} chart]</div>
		<figcaption>Shares issued</figcaption>
	</figure>
	<figure>
		<div>[Amount raised {chartType} chart]</div>
		<figcaption>Amount raised</figcaption>
	</figure>
	<!-- Figma: the legend. Share class names plus "Available"; colors come later. -->
	<ul aria-label="Chart legend">
		<li>[Class color] [Share class name] (one per share class)</li>
		<li>[Color] Available</li>
	</ul>
</div>

<style>
	.summary {
		display: grid;
		grid-template-columns: auto 1fr 1fr auto;
		align-items: center;
		gap: 24px;
	}
</style>
