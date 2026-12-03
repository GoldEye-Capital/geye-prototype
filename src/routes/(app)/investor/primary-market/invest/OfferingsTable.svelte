<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { formatMoney, formatPercent } from '#lib/format.ts';
	import type { Offering } from '#lib/stubs/offerings.ts';
	import { toggleOfferingHref } from './params.ts';

	// Figma: `Offerings` (44:218). Each row is drawn as `Button - Expand <name> details`.
	// The row toggles `?offering=`, so it's a link with aria-expanded. The page
	// passes the expanded row's content as a snippet, so it owns the loading state.
	let {
		offerings,
		expanded,
		details
	}: { offerings: Offering[]; expanded: string | null; details: Snippet } = $props();
</script>

{#if offerings.length === 0}
	<p>[Empty state: no open offerings]</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Name</th>
				<th scope="col">Symbol</th>
				<th scope="col">Price</th>
				<th scope="col">APR</th>
				<th scope="col">Maturity</th>
			</tr>
		</thead>
		<tbody>
			{#each offerings as offering (offering.id)}
				{@const open = offering.id === expanded}
				<tr>
					<th scope="row">
						<a
							href={toggleOfferingHref(page.url, offering.id, expanded)}
							aria-expanded={open}
							data-sveltekit-noscroll
							data-sveltekit-replacestate
						>
							[Offering icon] {offering.name} [Chevron icon]
						</a>
					</th>
					<td>{offering.symbol}</td>
					<td>{formatMoney(offering.price)}</td>
					<td>{formatPercent(offering.aprPercent)}</td>
					<td>{offering.maturityYears} Years</td>
				</tr>
				{#if open}
					<tr>
						<td colspan="5">{@render details()}</td>
					</tr>
				{/if}
			{/each}
		</tbody>
	</table>
{/if}
