<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate, formatMoney, formatNumber } from '#lib/format.ts';
	import type { Security } from '#lib/stubs/securities.ts';

	// Figma: `Table` (69:317). Header cells are sort buttons, not wired yet (sort
	// goes in the URL when it is; see plan question 14).
	let { securities, searched }: { securities: Security[]; searched: boolean } = $props();

	const columns = [
		'Name',
		'Status',
		'Outstanding',
		'Holders',
		'Amount raised',
		'Distributed to date',
		'Next distribution',
		'Unit price'
	];
</script>

{#if securities.length === 0}
	<p>
		{searched
			? '[Empty state: no securities match the search]'
			: '[Empty state: no securities yet]'}
	</p>
{:else}
	<table>
		<thead>
			<tr>
				{#each columns as column (column)}
					<th scope="col"><button type="button">{column} [Sort icon]</button></th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each securities as security (security.id)}
				<tr>
					<th scope="row">
						<a href={resolve('/(app)/issuer/securities/[id]', { id: security.id })}>
							{security.name}
						</a>
						<span>{security.kind}</span>
						<!-- The actions menu isn't drawn (open question 26). -->
						<button type="button" aria-label="Actions for {security.name}">[More icon]</button>
					</th>
					<td>{security.status}</td>
					<td>{formatNumber(security.outstanding)}</td>
					<td>{formatNumber(security.holders)}</td>
					<td>{formatMoney(security.amountRaised)}</td>
					<td>{formatMoney(security.distributedToDate)}</td>
					<td>{formatDate(security.nextDistribution)}</td>
					<td>{formatMoney(security.unitPrice)}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
