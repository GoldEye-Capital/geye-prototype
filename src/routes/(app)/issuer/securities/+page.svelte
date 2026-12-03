<script lang="ts">
	import AsOfFilter from '#lib/components/ui/AsOfFilter.svelte';
	import Await from '#lib/components/ui/Await.svelte';
	import SecuritiesIntro from './SecuritiesIntro.svelte';
	import SecuritiesTable from './SecuritiesTable.svelte';
	import type { PageProps } from './$types';

	// Figma: `Securities` (69:2).
	let { data }: PageProps = $props();
</script>

<h1>Securities</h1>

<SecuritiesIntro />

<div class="toolbar">
	<div class="group">
		<!-- Menus aren't drawn (open question 26). -->
		<button type="button">[Icon] Filter</button>
		<button type="button">Sort by: [Default] [Chevron icon]</button>
		<button type="button">[Icon] Hide columns</button>
		<AsOfFilter asOf={data.query.asOf} keep={{ q: data.query.q }} />
	</div>
	<div class="group">
		<button type="button">Portfolio events <span>New</span></button>
		<button type="button">Manage securities</button>
		<button type="button">Export</button>
		<form method="GET" role="search" data-sveltekit-noscroll data-sveltekit-keepfocus>
			{#if data.query.asOf}
				<input type="hidden" name="as-of" value={data.query.asOf} />
			{/if}
			<label>
				[Search icon]
				<input type="search" name="q" placeholder="Search" value={data.query.q ?? ''} />
			</label>
		</form>
	</div>
</div>

<section aria-label="Securities">
	<Await promise={data.securities} label="securities">
		{#snippet children(securities)}
			<SecuritiesTable {securities} searched={data.query.q !== null} />
		{/snippet}
	</Await>
</section>

<style>
	.toolbar,
	.group {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}
</style>
