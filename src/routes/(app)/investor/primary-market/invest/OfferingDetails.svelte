<script lang="ts">
	import { formatMoney, formatNumber, formatPercent } from '#lib/format.ts';
	import type { Money } from '#lib/stubs/money.ts';
	import type { OfferingDetails } from '#lib/stubs/offerings.ts';
	import InvestForm from './InvestForm.svelte';

	// Figma: the expanded row in `Overlay-Invest offering dropdown` (174:179, 174:257, 174:268).
	let { details, available }: { details: OfferingDetails | null; available: Money } = $props();
</script>

{#if !details}
	<p>[Not found: this offering doesn't exist or is closed]</p>
{:else}
	<div class="details">
		<dl>
			<dt>Unit price</dt>
			<dd>{formatMoney(details.price)}</dd>
			<dt>Status</dt>
			<dd>{details.status}</dd>
			<dt>Indicative APR</dt>
			<dd>{formatPercent(details.aprPercent)}</dd>
			<dt>Maturity</dt>
			<dd>{details.maturityYears} Years</dd>
			<dt>Units available</dt>
			<dd>{formatNumber(details.unitsAvailable)}</dd>
			<dt>Min investment</dt>
			<dd>{formatMoney(details.minInvestment)}</dd>
			<dt>Settlement</dt>
			<dd>{details.settlement}</dd>
			<dt>Currency</dt>
			<dd>{details.currency}</dd>
			<dt>Offering ID</dt>
			<dd>{details.id}</dd>
			<dt>Issuer</dt>
			<dd>{details.issuer}</dd>
			<dt>Asset class</dt>
			<dd>{details.assetClass}</dd>
			<dt>Structure</dt>
			<dd>{details.structure}</dd>
		</dl>

		<section aria-labelledby="about-heading">
			<h3 id="about-heading">About</h3>
			<p>{details.about}</p>
		</section>

		<InvestForm offering={details} {available} />
	</div>
{/if}

<style>
	.details {
		display: grid;
		grid-template-columns: 1fr 1fr 18rem;
		gap: 24px;
	}

	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 8px 16px;
	}
</style>
