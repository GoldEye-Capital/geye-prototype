<script lang="ts">
	import { formatDate, formatMoney, formatNumber, formatPercent } from '#lib/format.ts';
	import type { SecurityCapitalization } from '#lib/stubs/securities.ts';

	// Figma: `Capitalization` table (172:366).
	let { capitalization: c }: { capitalization: SecurityCapitalization } = $props();

	const rows = $derived([
		{
			label: 'Amount raised',
			help: 'Capital contributed for issued units.',
			value: formatMoney(c.amountRaised)
		},
		{ label: 'Distributed', help: '[Help text]', value: formatMoney(c.distributed) },
		{ label: 'Total value', help: '[Help text]', value: formatMoney(c.totalValue) },
		{ label: 'Authorized', help: '[Help text]', value: formatNumber(c.authorizedUnits) },
		{ label: 'Ownership', help: '[Help text]', value: formatPercent(c.ownershipPercent) },
		{ label: 'Next distribution', help: '[Help text]', value: formatDate(c.nextDistribution) }
	]);
</script>

<table>
	<thead>
		<tr>
			<th scope="col">Metric</th>
			<th scope="col">Value</th>
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.label)}
			<tr>
				<th scope="row">{row.label} <button type="button" aria-label={row.help}>[?]</button></th>
				<td>{row.value}</td>
			</tr>
		{/each}
	</tbody>
</table>
