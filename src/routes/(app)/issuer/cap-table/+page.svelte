<script lang="ts">
	import { page } from '$app/state';
	import AsOfFilter from '#lib/components/ui/AsOfFilter.svelte';
	import Await from '#lib/components/ui/Await.svelte';
	import CapTableSummary from './CapTableSummary.svelte';
	import CapTableTabs from './CapTableTabs.svelte';
	import ChartTypeToggle, { type ChartType } from './ChartTypeToggle.svelte';
	import ShareClassTable from './ShareClassTable.svelte';
	import StakeholderTable from './StakeholderTable.svelte';
	import { viewHref, viewParam } from './params.ts';
	import type { PageProps } from './$types';

	// Figma: `Cap Table` (67:2). Only "By share class" is drawn.
	let { data }: PageProps = $props();

	// Chart type only changes how the same data is drawn, so it's local state, not URL.
	let chartType = $state<ChartType>('pie');
</script>

<h1>Cap Table</h1>

<div class="tab-bar">
	<CapTableTabs current={data.view} />
	<!-- Not drawn: export format, and whether it goes to the top bar's Downloads (open question 18). -->
	<button type="button">Export</button>
</div>

<div class="toolbar">
	<AsOfFilter asOf={data.asOf} keep={{ view: viewParam(data.view) }} />
	{#if data.view === 'share-class'}
		<ChartTypeToggle bind:value={chartType} />
	{/if}
</div>

{#if data.view === 'share-class'}
	<section aria-label="Cap table summary">
		<Await promise={data.summary} label="cap table summary">
			{#snippet children(summary)}
				<CapTableSummary {summary} {chartType} />
			{/snippet}
		</Await>
	</section>

	<section aria-labelledby="share-class-heading">
		<header>
			<h2 id="share-class-heading">Share Class</h2>
			<a href={viewHref(page.url, 'stakeholder')}>See a detailed stakeholder view [Arrow icon]</a>
		</header>
		<Await promise={data.shareClasses} label="share classes">
			{#snippet children(shareClasses)}
				<ShareClassTable rows={shareClasses.rows} totals={shareClasses.totals} />
			{/snippet}
		</Await>
	</section>
{:else if data.view === 'stakeholder'}
	<section aria-labelledby="stakeholder-heading">
		<h2 id="stakeholder-heading">[Stakeholders heading]</h2>
		<Await promise={data.stakeholders} label="stakeholders">
			{#snippet children(stakeholders)}
				<StakeholderTable {stakeholders} />
			{/snippet}
		</Await>
	</section>
{:else}
	<p>[{data.view} view: not designed in Figma (open question 17)]</p>
{/if}

<style>
	.tab-bar,
	.toolbar,
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
	}

	header {
		justify-content: flex-start;
	}
</style>
