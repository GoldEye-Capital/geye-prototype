<script lang="ts">
	import { page } from '$app/state';
	import { formatDate } from '#lib/format.ts';
	import Await from '#lib/components/ui/Await.svelte';
	import { documentCategories } from '#lib/stubs/investor-documents.ts';
	import { categoryHref } from './params.ts';
	import type { PageProps } from './$types';

	// Figma: `Account-Documents` (63:2). Filters on top, category nav and actions
	// on the left, the list on the right. Only the empty state is drawn.
	let { data }: PageProps = $props();
</script>

<!-- Figma draws no page heading here. The h1 keeps the page outline for screen readers. -->
<h1>Documents</h1>

<div class="filters" role="group" aria-label="Document filters">
	<!-- Filter options aren't drawn (open question 24). -->
	<button type="button">[Icon] Accounts [Chevron icon]</button>
	<button type="button">[Icon] All time [Chevron icon]</button>
</div>

<div class="columns">
	<aside aria-label="Document navigation">
		<nav aria-label="Document categories">
			<ul>
				{#each documentCategories as category (category.id)}
					<li>
						<a
							href={categoryHref(page.url, category.id)}
							aria-current={category.id === data.category ? 'page' : undefined}
							data-sveltekit-noscroll
						>
							[Icon] {category.label} [Chevron icon]
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<section aria-label="Document actions">
			<!-- What these open isn't drawn (open question 24). -->
			<button type="button">Generate document [Icon]</button>
			<button type="button">Add document [Icon]</button>
		</section>
	</aside>

	<section aria-label="Documents">
		<Await promise={data.documents} label="documents">
			{#snippet children(documents)}
				{#if documents.length === 0}
					<p>[Empty icon] Documents will show up here.</p>
				{:else}
					<!-- Rows aren't drawn: name and date only (open question 24). -->
					<ul>
						{#each documents as doc (doc.id)}
							<li>{doc.name} · {formatDate(doc.date)}</li>
						{/each}
					</ul>
				{/if}
			{/snippet}
		</Await>
	</section>
</div>

<style>
	.filters {
		display: flex;
		gap: 8px;
	}

	.columns {
		display: grid;
		grid-template-columns: 17.5rem 1fr;
		gap: 24px;
	}
</style>
