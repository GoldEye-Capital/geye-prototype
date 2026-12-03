<script lang="ts">
	import { formatMoney } from '#lib/format.ts';
	import type { FundingAccount, Wallet } from '#lib/stubs/wallet.ts';
	import { submitDeposit } from './deposit.ts';

	// Figma: the Deposit dialog body (167:602, 167:640). "Review deposit" implies
	// a review step that isn't drawn (open question 32), so it submits directly.
	// Money action: while pending the form is disabled, and nothing else on screen
	// changes until the stub resolves.
	let {
		accounts,
		wallet,
		onbusy
	}: { accounts: FundingAccount[]; wallet: Wallet; onbusy: (busy: boolean) => void } = $props();

	let amount = $state<number | null>(null);
	let fromAccount = $state('');
	let pending = $state(false);
	let error = $state<string | null>(null);

	async function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		if (amount === null || amount <= 0 || !fromAccount) return;
		pending = true;
		onbusy(true);
		error = null;
		try {
			await submitDeposit({ amount, fromAccount });
		} catch {
			error = "[Error: the deposit didn't go through. Nothing was charged.]";
		} finally {
			pending = false;
			onbusy(false);
		}
	}
</script>

<form {onsubmit} aria-busy={pending}>
	<fieldset disabled={pending}>
		<label>
			Amount
			<span>
				€ <input
					type="number"
					min="0.01"
					step="0.01"
					placeholder="0.00"
					required
					bind:value={amount}
				/>
			</span>
		</label>
		<label>
			From
			<select required bind:value={fromAccount}>
				<option value="" disabled>Choose account</option>
				{#each accounts as account (account.id)}
					<option value={account.id}>{account.name}</option>
				{/each}
			</select>
		</label>
		{#if accounts.length === 0}
			<p>[Empty state: no linked accounts. Link one on Move first.]</p>
		{/if}
		<label>
			To
			<select disabled>
				<option>Wallet · {formatMoney(wallet.available)}</option>
			</select>
		</label>
	</fieldset>
	{#if error}<p role="alert">{error}</p>{/if}
	<button type="submit" disabled={pending}>
		{pending ? '[Pending: submitting deposit…]' : 'Review deposit'}
	</button>
</form>

<style>
	form,
	fieldset {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
</style>
