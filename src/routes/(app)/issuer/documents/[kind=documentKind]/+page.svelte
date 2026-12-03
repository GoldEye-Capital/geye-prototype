<script lang="ts">
	import { page } from '$app/state';
	import Await from '#lib/components/ui/Await.svelte';
	import DocumentTable from './DocumentTable.svelte';
	import { documentKindConfig } from './kinds.ts';
	import { tabHref, tabParam } from './params.ts';
	import type { PageProps } from './$types';

	// Figma: the seven `Documents-*` frames (73:2, 75:2–80:2). Title, tab list,
	// then a tab panel with search, actions and the table.
	let { data }: PageProps = $props();

	const config = $derived(documentKindConfig[data.kind]);
	const keepTab = $derived(tabParam(config, data.tab));
</script>

<h1>{config.title}</h1>

<nav aria-label={config.tabsLabel}>
	{#each config.tabs as tab (tab.id)}
		<a
			href={tabHref(page.url, config, tab.id)}
			aria-current={tab.id === data.tab ? 'page' : undefined}
			data-sveltekit-noscroll
		>
			{tab.label}
		</a>
	{/each}
</nav>

<section aria-label={config.title}>
	<div class="toolbar">
		<form method="GET" role="search" data-sveltekit-noscroll data-sveltekit-keepfocus>
			{#if keepTab}
				<input type="hidden" name="tab" value={keepTab} />
			{/if}
			<label>
				[Search icon]
				<input type="search" name="q" placeholder="Search" value={data.q ?? ''} />
			</label>
		</form>
		<div class="actions">
			<!-- What these open isn't drawn (open question 29). -->
			<button type="button">Manage documents</button>
			<button type="button">[Plus icon] Create document</button>
		</div>
	</div>

	<Await promise={data.documents} label={config.title.toLowerCase()}>
		{#snippet children(documents)}
			<DocumentTable {documents} columns={config.columns} searched={data.q !== null} />
		{/snippet}
	</Await>
</section>

<style>
	nav,
	.toolbar,
	.actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	nav {
		justify-content: flex-start;
	}
</style>
