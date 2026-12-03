<script lang="ts">
	import type { Page } from '#lib/stubs/paging.ts';
	import type { PlaceholderRow } from '#lib/stubs/placeholder-lists.ts';
	import Pager from './Pager.svelte';

	// Stands in for the tables of the three empty frames (Investors, Order History,
	// Transfer History) until they're designed (open question 20). Only the paging
	// is real. Replace with a plain <table> per screen once the columns exist.
	let { list, noun }: { list: Page<PlaceholderRow>; noun: string } = $props();
</script>

{#if list.rows.length === 0}
	<p>[Empty state: no {noun} yet]</p>
{:else}
	<ul>
		{#each list.rows as row (row.id)}
			<li>[Row: columns not designed] {row.label}</li>
		{/each}
	</ul>
	<Pager page={list.page} pageCount={list.pageCount} total={list.total} />
{/if}
