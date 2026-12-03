<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import GeneralPreferences from '#lib/components/ui/GeneralPreferences.svelte';
	import HelpLinks from '#lib/components/ui/HelpLinks.svelte';
	import ProfileDetails from '#lib/components/ui/ProfileDetails.svelte';
	import SettingsNav from '#lib/components/ui/SettingsNav.svelte';
	import { sectionLabel } from '#lib/settings-sections.ts';
	import { issuerSettings } from './sections.ts';
	import type { PageProps } from './$types';

	// Figma: `Settings` (85:2). Same three columns as investor Settings: section nav, the open
	// section, and a sidebar with preferences and help.
	let { data }: PageProps = $props();
</script>

<div class="columns">
	<SettingsNav groups={issuerSettings} current={data.section} />

	<section aria-labelledby="section-heading">
		<header>
			<h1 id="section-heading">{sectionLabel(issuerSettings, data.section)}</h1>
			{#if data.section === 'club-profile'}
				<p>[Section intro: review the identity and contact information on your account]</p>
			{/if}
		</header>
		{#if data.profile}
			<!-- Figma draws the investor's personal profile here, not a club profile (open question 28). -->
			<Await promise={data.profile} label="profile">
				{#snippet children(profile)}
					<ProfileDetails {profile} />
				{/snippet}
			</Await>
		{:else}
			<p>
				[{sectionLabel(issuerSettings, data.section)}: not designed in Figma (open question 23)]
			</p>
		{/if}
	</section>

	<aside aria-label="General preferences and support">
		<section aria-labelledby="preferences-heading">
			<h2 id="preferences-heading">General preferences</h2>
			<Await promise={data.preferences} label="preferences">
				{#snippet children(preferences)}
					<GeneralPreferences {preferences} />
				{/snippet}
			</Await>
		</section>
		<HelpLinks />
	</aside>
</div>

<style>
	.columns {
		display: grid;
		grid-template-columns: 14rem 1fr 16rem;
		gap: 28px;
	}

	aside {
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
</style>
