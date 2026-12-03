<script lang="ts">
	import { formatDate } from '#lib/format.ts';
	import type { IssuerDocument } from '#lib/stubs/issuer-documents.ts';
	import type { DocumentColumn } from './kinds.ts';

	// Figma: the table in each Documents frame (for example `Statements`, 73:243).
	// Unlike the other screens' tables (plan question 11), all seven share one
	// component: every cell is plain text or a date, so a column list is enough.
	let {
		documents,
		columns,
		searched
	}: { documents: IssuerDocument[]; columns: DocumentColumn[]; searched: boolean } = $props();
</script>

{#if documents.length === 0}
	<p>
		{searched ? '[Empty state: no documents match the search]' : '[Empty state: no documents yet]'}
	</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Name</th>
				{#each columns as column (column.id)}
					<th scope="col">{column.label}</th>
				{/each}
				<td></td>
			</tr>
		</thead>
		<tbody>
			{#each documents as doc (doc.id)}
				<tr>
					<th scope="row">{doc.name}</th>
					{#each columns as column (column.id)}
						{@const value = doc.values[column.id]}
						<td>{value ? (column.date ? formatDate(value) : value) : '—'}</td>
					{/each}
					<!-- The document viewer isn't drawn (open question 29). -->
					<td><button type="button" aria-label="View {doc.name}">View</button></td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
