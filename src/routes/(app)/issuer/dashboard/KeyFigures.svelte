<script lang="ts">
	import { formatDate, formatMoney, formatNumber } from '#lib/format.ts';
	import type { KeyFigures } from '#lib/stubs/dashboard.ts';

	// Figma: four figure links (65:349, 65:362, 65:373, 65:384), each labelled
	// "<label>: <value>". Where they go isn't drawn (open question 25).
	let { figures }: { figures: KeyFigures } = $props();

	const items = $derived([
		{ label: 'Amount raised', value: formatMoney(figures.amountRaised) },
		{ label: 'Distributed to date', value: formatMoney(figures.distributedToDate) },
		{ label: 'Shares issued', value: formatNumber(figures.sharesIssued) },
		{ label: 'Next distribution date', value: formatDate(figures.nextDistributionDate) }
	]);
</script>

<ul>
	{#each items as item (item.label)}
		<li>
			<a href="#not-designed">
				<span>{item.label}</span>
				<strong>{item.value}</strong>
				[Arrow icon]
			</a>
		</li>
	{/each}
</ul>
