<script lang="ts">
	import RoleSwitcher from '#lib/components/dev/RoleSwitcher.svelte';
	import StubModeSwitcher from '#lib/components/dev/StubModeSwitcher.svelte';
	import Footer from '#lib/components/shell/Footer.svelte';
	import Screen from '#lib/components/shell/Screen.svelte';
	import Sidebar from '#lib/components/shell/Sidebar.svelte';
	import Topbar from '#lib/components/shell/Topbar.svelte';
	import { navFor } from '#lib/nav.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<Screen>
	{#snippet sidebar()}
		<Sidebar portal={navFor('investor')} />
	{/snippet}
	{#snippet topbar()}
		<Topbar><StubModeSwitcher /><RoleSwitcher current="investor" /></Topbar>
	{/snippet}
	{#snippet footer()}
		<Footer />
	{/snippet}
	{@render children()}
</Screen>
