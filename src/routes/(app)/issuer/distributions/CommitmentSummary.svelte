<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { CommitmentSummary } from '#lib/stubs/distributions.ts';

	// Figma: `Section - Commitment Summary` (71:235). The three actions are money
	// flows with no frames (open question 27).
	let { summary }: { summary: CommitmentSummary } = $props();
</script>

<section aria-labelledby="commitment-heading">
	<header>
		<h3 id="commitment-heading">Commitment Summary</h3>
		<div class="actions">
			<button type="button">Request Wire Instructions</button>
			<button type="button">Open raise</button>
			<button type="button">Request distribution</button>
		</div>
	</header>
	<dl>
		<div>
			<dt>Offering capital</dt>
			<dd>{formatMoney(summary.offeringCapital)}</dd>
		</div>
		<div>
			<dt>Distributed to date</dt>
			<dd>{formatMoney(summary.distributedToDate)}</dd>
		</div>
		<div>
			<dt>Current distribution</dt>
			<dd>{formatMoney(summary.currentDistribution)}</dd>
		</div>
		<div>
			<dt>Ready for transfer</dt>
			<dd>{formatMoney(summary.readyForTransfer)}</dd>
		</div>
	</dl>
	<h4>Additional Information</h4>
	<dl>
		<div>
			<dt>Pending wire follow-up</dt>
			<dd>{formatNumber(summary.pendingWireFollowUps)}</dd>
		</div>
		<div>
			<dt>Units outstanding</dt>
			<dd>{formatNumber(summary.unitsOutstanding)}</dd>
		</div>
	</dl>
</section>

<style>
	header,
	.actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	dl {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}
</style>
