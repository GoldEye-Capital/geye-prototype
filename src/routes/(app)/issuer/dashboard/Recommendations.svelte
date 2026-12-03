<script lang="ts">
	import type { Recommendation } from '#lib/stubs/dashboard.ts';

	// Figma: `Recommendations` (65:318). Where each action goes isn't drawn (open question 25).
	let { recommendations }: { recommendations: Recommendation[] } = $props();
</script>

{#if recommendations.length === 0}
	<p>[Empty state: no recommendations]</p>
{:else}
	<ul>
		{#each recommendations as rec (rec.id)}
			<li>
				<article aria-labelledby="{rec.id}-title">
					<h3 id="{rec.id}-title">{rec.title}</h3>
					<p>{rec.description}</p>
					<a href="#not-designed">{rec.action} [Arrow icon]</a>
				</article>
			</li>
		{/each}
	</ul>
{/if}
