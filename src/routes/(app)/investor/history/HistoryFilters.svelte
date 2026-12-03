<script lang="ts">
	import { transactionTypes, type TransactionQuery } from '#lib/stubs/history.ts';

	// Figma: the Filters panel (52:376): search plus three filter buttons. It's a GET
	// form, so submitting navigates to `?q=&type=` and `load` reruns.
	// Status and Cash flow options aren't drawn (open question 21), so they only
	// offer "All" for now.
	let { filters }: { filters: TransactionQuery } = $props();
</script>

<form method="GET" data-sveltekit-noscroll data-sveltekit-keepfocus>
	<label>
		[Search icon]
		<input type="search" name="q" placeholder="Search transactions…" value={filters.q ?? ''} />
	</label>
	<label>
		Event type
		<select name="type" value={filters.type ?? ''}>
			<option value="">All types</option>
			{#each transactionTypes as type (type.id)}
				<option value={type.id}>{type.label}</option>
			{/each}
		</select>
	</label>
	<label>
		Status
		<select disabled>
			<option>All statuses</option>
		</select>
	</label>
	<label>
		Cash flow
		<select disabled>
			<option>All flows</option>
		</select>
	</label>
	<button type="submit">Apply</button>
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
</style>
