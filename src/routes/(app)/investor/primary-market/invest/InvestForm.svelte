<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { Money } from '#lib/stubs/money.ts';
	import type { OfferingDetails } from '#lib/stubs/offerings.ts';
	import { estimateUnits } from './invest.ts';

	// Figma: `Invest` in the expanded row (174:268). The amount is form input, so
	// it's local state. Review is a money action: it will open the confirm step
	// (probably Overlay-Investment Sign & Invest, open question 7) in phase 7.
	let { offering, available }: { offering: OfferingDetails; available: Money } = $props();

	// Starts at the minimum. The form remounts when another row opens, so reading
	// the initial value only is intended.
	// svelte-ignore state_referenced_locally
	let amount = $state(offering.minInvestment.amount);
	const units = $derived(estimateUnits(amount, offering.price.amount));
</script>

<form aria-labelledby="invest-heading" onsubmit={(event) => event.preventDefault()}>
	<h3 id="invest-heading">Buy in</h3>
	<!-- Not drawn: what the currency button offers. -->
	<button type="button">{offering.currency} [Chevron icon]</button>
	<label>
		Amount
		<input type="number" min="0" step="any" bind:value={amount} />
	</label>
	<dl>
		<dt>Est price</dt>
		<dd>{formatMoney(offering.price)}</dd>
		<dt>Units</dt>
		<dd>{formatNumber(units)}</dd>
	</dl>
	<button type="submit">Review {formatMoney({ amount, currency: offering.currency })}</button>
	<p>{formatMoney(available)} available</p>
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
</style>
