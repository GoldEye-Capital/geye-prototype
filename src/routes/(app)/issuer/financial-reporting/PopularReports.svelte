<script lang="ts">
	import type { Report } from '#lib/stubs/reports.ts';

	// Figma: `Most popular` (72:236). The report name is a button; what it opens and
	// the actions menu aren't drawn (open question 30).
	let { reports, searched }: { reports: Report[]; searched: boolean } = $props();
</script>

{#if reports.length === 0}
	<p>{searched ? '[Empty state: no reports match the search]' : '[Empty state: no reports]'}</p>
{:else}
	<ul>
		{#each reports as report (report.id)}
			<li>
				<button type="button">[Report icon] {report.name}</button>
				<p>{report.description}</p>
				<button type="button" aria-label="Report actions for {report.name}">[More icon]</button>
			</li>
		{/each}
	</ul>
{/if}

<style>
	ul {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}
</style>
