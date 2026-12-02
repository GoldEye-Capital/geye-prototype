<script lang="ts">
	import { formatDate, formatMoney, formatPercent } from '#lib/format.ts';
	import type { DistributionSummary, Payout } from '#lib/stubs/portfolio.ts';

	// Figma: the Distributions card on Portfolio (40:446).
	let { summary }: { summary: DistributionSummary } = $props();

	const statusLabel: Record<Payout['status'], string> = {
		paid: 'Paid',
		next: 'Next',
		scheduled: 'Scheduled'
	};
</script>

<dl>
	<div>
		<dt>[Icon] Distributions received</dt>
		<dd>{formatMoney(summary.received)}</dd>
	</div>
	<div>
		<dt>[Icon] Still scheduled</dt>
		<dd>{formatMoney(summary.scheduled)}</dd>
	</div>
	<div>
		<dt>[Icon] Program total</dt>
		<dd>{formatMoney(summary.programTotal)}</dd>
	</div>
	<div>
		<dt>[Icon] YTD return</dt>
		<dd>{formatPercent(summary.ytdReturnPercent, { signed: true })}</dd>
	</div>
</dl>

{#if summary.payouts.length === 0}
	<p>[Empty state: no payouts scheduled]</p>
{:else}
	<!-- Figma: `Numbered List - Payout schedule`. The next payout is highlighted. -->
	<ol aria-label="Payout schedule">
		{#each summary.payouts as payout (payout.period)}
			<li aria-current={payout.status === 'next' ? 'true' : undefined}>
				<p>[Status dot] {payout.period}</p>
				<p>{formatMoney(payout.amount)}</p>
				<p>{statusLabel[payout.status]} · {formatDate(payout.date)}</p>
			</li>
		{/each}
	</ol>
{/if}

<style>
	dl,
	ol {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}
</style>
