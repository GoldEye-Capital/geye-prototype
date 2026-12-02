<script lang="ts">
	import RoleSwitcher from '#lib/components/dev/RoleSwitcher.svelte';
	import Footer from '#lib/components/shell/Footer.svelte';
	import Screen from '#lib/components/shell/Screen.svelte';
	import Topbar from '#lib/components/shell/Topbar.svelte';
	import { session } from '#lib/session.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<Screen>
	{#snippet sidebar()}
		<nav aria-label="investor navigation">[Investor sidebar for {session.tenant.name}]</nav>
	{/snippet}
	{#snippet topbar()}
		<Topbar><RoleSwitcher current="investor" /></Topbar>
	{/snippet}
	{#snippet footer()}
		<Footer />
	{/snippet}
	{@render children()}
</Screen>
