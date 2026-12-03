<script lang="ts">
	import { formatDate, formatNumber } from '#lib/format.ts';
	import type { Issuance } from '#lib/stubs/securities.ts';

	// Figma: `Holdings summary` table (172:443).
	let { issuances }: { issuances: Issuance[] } = $props();
</script>

{#if issuances.length === 0}
	<p>[Empty state: no units issued yet]</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Issuance</th>
				<th scope="col">Issued to</th>
				<th scope="col">Units</th>
				<th scope="col">Issue date</th>
			</tr>
		</thead>
		<tbody>
			{#each issuances as row (row.id)}
				<tr>
					<th scope="row">{row.name}</th>
					<td>{row.issuedTo}</td>
					<td>{formatNumber(row.units)}</td>
					<td>{formatDate(row.issueDate)}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
