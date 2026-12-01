<script lang="ts">
	import RoleSwitcher from '#lib/components/dev/RoleSwitcher.svelte';
	import { session } from '#lib/session.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<!-- Placeholder investor shell. Phase 3 replaces these with the shell components. -->
<nav aria-label="investor navigation">[Investor sidebar for {session.tenant.name}]</nav>
<header>[Topbar] <RoleSwitcher current="investor" /></header>
<main>
	{@render children()}
</main>
<footer>[Footer]</footer>
