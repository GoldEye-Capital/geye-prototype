<script lang="ts">
	import RoleSwitcher from '#lib/components/dev/RoleSwitcher.svelte';
	import StubModeSwitcher from '#lib/components/dev/StubModeSwitcher.svelte';
	import Footer from '#lib/components/shell/Footer.svelte';
	import Screen from '#lib/components/shell/Screen.svelte';
	import Sidebar from '#lib/components/shell/Sidebar.svelte';
	import Topbar from '#lib/components/shell/Topbar.svelte';
	import ProfileMenu from '#lib/components/overlays/ProfileMenu.svelte';
	import { navFor } from '#lib/nav.ts';
	import { closeOverlay, openOverlay } from '#lib/overlay.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	// The account button toggles the Profile menu.
	function toggleProfileMenu() {
		void (data.overlay?.id === 'profile-menu'
			? closeOverlay()
			: openOverlay({ id: 'profile-menu' }));
	}
</script>

<Screen>
	{#snippet sidebar()}
		<Sidebar
			portal={navFor('investor')}
			onaccount={toggleProfileMenu}
			accountOpen={data.overlay?.id === 'profile-menu'}
		/>
	{/snippet}
	{#snippet topbar()}
		<Topbar><StubModeSwitcher /><RoleSwitcher current="investor" /></Topbar>
	{/snippet}
	{#snippet footer()}
		<Footer />
	{/snippet}
	{@render children()}
</Screen>

<!-- Overlays render over any investor page; which one is open comes from the URL. -->
{#if data.overlay?.id === 'profile-menu'}
	<ProfileMenu />
{/if}
