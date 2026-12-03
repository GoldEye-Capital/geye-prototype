<script lang="ts">
	import type { Page } from '#lib/stubs/paging.ts';
	import type { Stakeholder } from '#lib/stubs/cap-table.ts';
	import Pager from '#lib/components/ui/Pager.svelte';

	// Not drawn in Figma (open question 17). Built to test URL paging (plan question 14).
	let { stakeholders }: { stakeholders: Page<Stakeholder> } = $props();
</script>

{#if stakeholders.rows.length === 0}
	<p>[Empty state: no stakeholders]</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">[Stakeholder]</th>
				<th scope="col">[Stakeholder columns: not designed]</th>
			</tr>
		</thead>
		<tbody>
			{#each stakeholders.rows as stakeholder (stakeholder.id)}
				<tr>
					<th scope="row">{stakeholder.name}</th>
					<td>[Holdings by class]</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<Pager page={stakeholders.page} pageCount={stakeholders.pageCount} total={stakeholders.total} />
{/if}
