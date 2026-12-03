<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import Disclosures from '#lib/components/ui/Disclosures.svelte';
	import WalletCard from '#lib/components/ui/WalletCard.svelte';
	import HowItWorks from './HowItWorks.svelte';
	import OfferingDetails from './OfferingDetails.svelte';
	import OfferingsTable from './OfferingsTable.svelte';
	import type { PageProps } from './$types';

	// Figma: `Primary Market-Invest` (44:2). The expanded row is
	// `Overlay-Invest offering dropdown` (174:4).
	let { data }: PageProps = $props();
</script>

<!-- Figma draws no page heading here. The h1 keeps the page outline for screen readers. -->
<h1>Invest</h1>

<div class="columns">
	<section aria-labelledby="offerings-heading">
		<h2 id="offerings-heading">Offerings</h2>
		<Await promise={data.offerings} label="offerings">
			{#snippet children(offerings)}
				<OfferingsTable {offerings} expanded={data.offering}>
					{#snippet details()}
						{#if data.details}
							<Await promise={data.details} label="offering details">
								{#snippet children(details)}
									{#await data.wallet then wallet}
										<OfferingDetails {details} available={wallet.available} />
									{/await}
								{/snippet}
							</Await>
						{/if}
					{/snippet}
				</OfferingsTable>
			{/snippet}
		</Await>
	</section>

	<aside aria-label="Invest sidebar">
		<section aria-labelledby="wallet-heading">
			<h2 id="wallet-heading">Wallet</h2>
			<Await promise={data.wallet} label="wallet">
				{#snippet children(wallet)}
					<WalletCard {wallet} />
				{/snippet}
			</Await>
		</section>
		<HowItWorks />
	</aside>
</div>

<Disclosures />

<style>
	.columns {
		display: grid;
		grid-template-columns: 1fr 22rem;
		gap: 48px;
	}

	aside {
		display: flex;
		flex-direction: column;
		gap: 48px;
	}
</style>
