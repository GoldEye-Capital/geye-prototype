<script lang="ts" module>
	export type ChartType = 'pie' | 'bar';
</script>

<script lang="ts">
	// Figma: `Chart type` (67:250). Only the pie charts are drawn (open question 17).
	let { value = $bindable() }: { value: ChartType } = $props();
</script>

<div role="group" aria-label="Chart type">
	<button type="button" aria-pressed={value === 'pie'} onclick={() => (value = 'pie')}>
		[Pie chart icon]
	</button>
	<button type="button" aria-pressed={value === 'bar'} onclick={() => (value = 'bar')}>
		[Bar chart icon]
	</button>
</div>

<style>
	div {
		display: flex;
	}
</style>
