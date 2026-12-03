<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatMoney } from '#lib/format.ts';
	import { openOverlay } from '#lib/overlay.ts';
	import type { Wallet } from '#lib/stubs/wallet.ts';

	// Figma: the Wallet card in the Portfolio sidebar (40:577) and the Invest sidebar (44:285).
	let { wallet }: { wallet: Wallet } = $props();
</script>

<div>
	<p>{formatMoney(wallet.available)} {wallet.available.currency}</p>
	<p>Available to invest</p>
</div>
<div class="actions">
	<!-- Opens Overlay-Deposit. The frame doesn't show its opener (open question 7);
	this is the likeliest one. -->
	<button type="button" onclick={() => void openOverlay({ id: 'deposit' })}>
		[Plus icon] Add funds
	</button>
	<a href={resolve('investor/move')}>Move</a>
</div>

<style>
	.actions {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
	}
</style>
