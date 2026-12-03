<script lang="ts">
	import type { ReportCollection } from '#lib/stubs/reports.ts';

	// Figma: `Recommended for you` (72:295). Where the actions go isn't drawn (open question 30).
	let { collections }: { collections: ReportCollection[] } = $props();
</script>

{#if collections.length === 0}
	<p>[Empty state: no recommendations]</p>
{:else}
	<ul>
		{#each collections as collection (collection.id)}
			<li>
				<article aria-labelledby="{collection.id}-title">
					<p>{collection.badge}</p>
					<h3 id="{collection.id}-title">{collection.title}</h3>
					<p>{collection.description}</p>
					<button type="button">{collection.action}</button>
				</article>
			</li>
		{/each}
	</ul>
{/if}

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}
</style>
