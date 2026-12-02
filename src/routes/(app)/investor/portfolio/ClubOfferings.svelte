<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatMoney } from '#lib/format.ts';
	import type { Money } from '#lib/stubs/money.ts';

	// Figma: the "Club offerings" callout (40:244).
	let { available }: { available: Money } = $props();
</script>

<section aria-labelledby="offerings-heading">
	<div>
		<p>Club offerings</p>
		<h2 id="offerings-heading">Offerings outside your book</h2>
		<p>{formatMoney(available)} ready to deploy · [Offerings callout text]</p>
	</div>
	<a href={resolve('investor/primary-market/invest')}>Browse offerings [Arrow icon]</a>
</section>

<style>
	section {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
	}
</style>
