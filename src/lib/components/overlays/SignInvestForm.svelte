<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { Investment } from '#lib/stubs/investments.ts';
	import { submitSignature } from './sign-invest.ts';

	// Figma: the body of `Overlay-Investment Sign & Invest` (164:555): the order
	// summary, a typed signature, the agreement checkbox and the submit button.
	// Money action: pending state, nothing changes until the stub resolves.
	let { investment, onbusy }: { investment: Investment | null; onbusy: (busy: boolean) => void } =
		$props();

	let fullName = $state('');
	let agreed = $state(false);
	let pending = $state(false);
	let error = $state<string | null>(null);

	async function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!investment || !fullName.trim() || !agreed) return;
		pending = true;
		onbusy(true);
		error = null;
		try {
			await submitSignature({ id: investment.id, fullName: fullName.trim() });
		} catch {
			error = "[Error: the signature didn't go through. Nothing was charged.]";
		} finally {
			pending = false;
			onbusy(false);
		}
	}
</script>

{#if !investment}
	<p>[Not found: this investment doesn't exist or can't be signed]</p>
{:else}
	<form {onsubmit} aria-busy={pending}>
		<dl>
			<dt>Security</dt>
			<dd>{investment.offering}</dd>
			<dt>Ticker</dt>
			<dd>{investment.symbol}</dd>
			<dt>Investment</dt>
			<dd>{formatMoney(investment.price)}</dd>
			<dt>Units</dt>
			<dd>{formatNumber(investment.units)}</dd>
			<dt>Payment Method</dt>
			<dd>{investment.paymentMethod}</dd>
			<dt>Total due</dt>
			<dd>{formatMoney(investment.amount)}</dd>
		</dl>
		<fieldset disabled={pending}>
			<label>
				Type your full name
				<input type="text" autocomplete="name" required bind:value={fullName} />
			</label>
			<label>
				<input type="checkbox" required bind:checked={agreed} />
				I agree to the Subscription Agreement and related [documents, with links]
			</label>
		</fieldset>
		{#if error}<p role="alert">{error}</p>{/if}
		<button type="submit" disabled={pending}>
			{pending ? '[Pending: signing…]' : `Sign & Invest ${formatMoney(investment.amount)}`}
		</button>
	</form>
{/if}

<style>
	form,
	fieldset {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 8px 16px;
	}
</style>
