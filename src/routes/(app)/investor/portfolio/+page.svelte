<script lang="ts">
	import { resolve } from '$app/paths';
	import Await from '#lib/components/ui/Await.svelte';
	import BalanceOverview from './BalanceOverview.svelte';
	import ClubOfferings from './ClubOfferings.svelte';
	import DistributionsSummary from './DistributionsSummary.svelte';
	import HelpLinks from './HelpLinks.svelte';
	import HoldingsTable from './HoldingsTable.svelte';
	import PerformanceRange from './PerformanceRange.svelte';
	import WalletCard from './WalletCard.svelte';
	import type { PageProps } from './$types';

	// Figma: `Portfolio-Portfolio` (40:2). The page owns the section frames and the
	// loading states; the components get resolved data only.
	let { data }: PageProps = $props();
</script>

<!-- Figma draws no page heading here. The h1 keeps the page outline for screen readers. -->
<h1>Portfolio</h1>

<div class="columns">
	<div class="column">
		<section aria-label="Balance overview">
			<Await promise={data.netWorth} label="net worth">
				{#snippet children(netWorth)}
					<BalanceOverview {netWorth} />
				{/snippet}
			</Await>
			<PerformanceRange current={data.range} />
		</section>

		<Await promise={data.wallet} label="club offerings">
			{#snippet children(wallet)}
				<ClubOfferings available={wallet.available} />
			{/snippet}
		</Await>

		<section aria-labelledby="holdings-heading">
			<h2 id="holdings-heading">Holdings</h2>
			<Await promise={data.holdings} label="holdings">
				{#snippet children(holdings)}
					<HoldingsTable {holdings} />
				{/snippet}
			</Await>
		</section>

		<section aria-labelledby="distributions-heading">
			<h2 id="distributions-heading">Distributions</h2>
			<Await promise={data.distributions} label="distributions">
				{#snippet children(summary)}
					<DistributionsSummary {summary} />
				{/snippet}
			</Await>
		</section>

		<section aria-label="Important disclosures">
			<p>[Important disclosures: risk, third-party data, informational only, offering notices]</p>
			<p>
				<a href={resolve('risk')}>Risk Disclosures</a>
			</p>
		</section>
	</div>

	<aside aria-label="Portfolio sidebar">
		<section aria-labelledby="wallet-heading">
			<h2 id="wallet-heading">Wallet</h2>
			<Await promise={data.wallet} label="wallet">
				{#snippet children(wallet)}
					<WalletCard {wallet} />
				{/snippet}
			</Await>
		</section>

		<HelpLinks />
	</aside>
</div>

<style>
	.columns {
		display: grid;
		grid-template-columns: 1fr 22rem;
		gap: 48px;
	}

	.column,
	aside {
		display: flex;
		flex-direction: column;
		gap: 48px;
	}
</style>
