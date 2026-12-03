<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatMoney } from '#lib/format.ts';
	import type { Wallet } from '#lib/stubs/wallet.ts';

	// Figma: the Wallet card in the Portfolio sidebar (40:577) and the Invest sidebar (44:285).
	let { wallet }: { wallet: Wallet } = $props();
</script>

<div>
	<p>{formatMoney(wallet.available)} {wallet.available.currency}</p>
	<p>Available to invest</p>
</div>
<div class="actions">
	<!-- Probably opens Overlay-Deposit (open question 7). Wired in phase 7. -->
	<button type="button">[Plus icon] Add funds</button>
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
