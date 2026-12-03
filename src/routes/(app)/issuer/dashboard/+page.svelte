<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import CapitalMix from './CapitalMix.svelte';
	import KeyFigures from './KeyFigures.svelte';
	import Recommendations from './Recommendations.svelte';
	import TaskList from './TaskList.svelte';
	import type { PageProps } from './$types';

	// Figma: `Dashboard` (65:2). A 2 × 2 grid: Your Tasks | Snapshot, then
	// Recommendations | key figures.
	let { data }: PageProps = $props();
</script>

<h1>Welcome back, [First name]</h1>

<div class="grid">
	<section aria-labelledby="tasks-heading">
		<h2 id="tasks-heading">Your Tasks</h2>
		<Await promise={data.tasks} label="tasks">
			{#snippet children(tasks)}
				<TaskList {tasks} />
			{/snippet}
		</Await>
	</section>

	<aside aria-labelledby="snapshot-heading">
		<h2 id="snapshot-heading">Snapshot</h2>
		<Await promise={data.capitalMix} label="capital mix">
			{#snippet children(mix)}
				<CapitalMix {mix} />
			{/snippet}
		</Await>
	</aside>

	<section aria-labelledby="recommendations-heading">
		<h2 id="recommendations-heading">Recommendations</h2>
		<Await promise={data.recommendations} label="recommendations">
			{#snippet children(recommendations)}
				<Recommendations {recommendations} />
			{/snippet}
		</Await>
	</section>

	<section aria-label="Key figures">
		<Await promise={data.keyFigures} label="key figures">
			{#snippet children(figures)}
				<KeyFigures {figures} />
			{/snippet}
		</Await>
	</section>
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: 1fr 14.5rem;
		gap: 24px 44px;
	}
</style>
