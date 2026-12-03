<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Await from '#lib/components/ui/Await.svelte';
	import Capitalization from './Capitalization.svelte';
	import FundPerformance from './FundPerformance.svelte';
	import HoldingsSummary from './HoldingsSummary.svelte';
	import InvestmentsSummary from './InvestmentsSummary.svelte';
	import SecuritySummary from './SecuritySummary.svelte';
	import TopInvestments from './TopInvestments.svelte';
	import { sectionHref, securitySections } from './params.ts';
	import type { PageProps } from './$types';

	// Figma: `Securities-Detail` (172:4). Breadcrumb, section nav, then the
	// Overview sections stacked in one column.
	let { data }: PageProps = $props();

	// Table or chart only changes how the same figures are drawn: local state (plan question 14).
	let showChart = $state(false);
</script>

<nav aria-label="Breadcrumb">
	<ol>
		<li><a href={resolve('issuer/securities')}>All Securities</a></li>
		<!-- Figma's last crumb reads "Securities"; the security's name is assumed. -->
		<li aria-current="page">{data.security.name}</li>
	</ol>
</nav>

<!-- Figma draws no heading for the security. The h1 keeps the page outline for screen readers. -->
<h1>{data.security.name}</h1>

<nav aria-label="Security sections">
	{#each securitySections as section (section.id)}
		<a
			href={sectionHref(page.url, section.id)}
			aria-current={section.id === data.section ? 'page' : undefined}
			data-sveltekit-noscroll
		>
			{section.label}
		</a>
	{/each}
	<!-- What "More" offers isn't drawn (open question 4). -->
	<button type="button">More [Chevron icon]</button>
</nav>

{#if data.section !== 'overview'}
	<p>[{data.section} section: not designed in Figma (open question 4)]</p>
{:else}
	<div class="overview">
		<SecuritySummary security={data.security} />

		<section aria-labelledby="performance-heading">
			<header>
				<h2 id="performance-heading">Fund performance</h2>
				<button type="button" aria-pressed={showChart} onclick={() => (showChart = !showChart)}>
					[Chart icon] Switch to {showChart ? 'table' : 'chart'} view
				</button>
			</header>
			<Await promise={data.performance} label="fund performance">
				{#snippet children(performance)}
					<FundPerformance {performance} {showChart} />
				{/snippet}
			</Await>
		</section>

		<section aria-labelledby="capitalization-heading">
			<header>
				<h2 id="capitalization-heading">Capitalization</h2>
				<!-- What View details opens isn't drawn (open question 4). -->
				<button type="button">View details</button>
			</header>
			<Await promise={data.capitalization} label="capitalization">
				{#snippet children(capitalization)}
					<Capitalization {capitalization} />
				{/snippet}
			</Await>
		</section>

		<section aria-labelledby="holdings-heading">
			<header>
				<h2 id="holdings-heading">Holdings summary</h2>
				<button type="button">View details</button>
			</header>
			<Await promise={data.issuances} label="holdings summary">
				{#snippet children(issuances)}
					<HoldingsSummary {issuances} />
				{/snippet}
			</Await>
		</section>

		<section aria-labelledby="investments-heading">
			<h2 id="investments-heading">Investments summary</h2>
			<Await promise={data.investments} label="investments summary">
				{#snippet children(summary)}
					<InvestmentsSummary {summary} />
				{/snippet}
			</Await>
		</section>

		<section aria-labelledby="top-heading">
			<header>
				<h2 id="top-heading">Top 5 investments by capital</h2>
				<button type="button" aria-label="Largest named investments in this security.">[?]</button>
			</header>
			<Await promise={data.topInvestments} label="top investments">
				{#snippet children(rows)}
					<TopInvestments {rows} />
				{/snippet}
			</Await>
		</section>
	</div>
{/if}

<style>
	nav[aria-label='Breadcrumb'] ol,
	nav[aria-label='Security sections'],
	header {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	header {
		justify-content: space-between;
	}

	.overview {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}
</style>
