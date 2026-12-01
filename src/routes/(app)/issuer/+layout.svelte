<script lang="ts">
	import RoleSwitcher from '#lib/components/dev/RoleSwitcher.svelte';
	import { session } from '#lib/session.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<!-- Placeholder issuer shell. Phase 3 replaces these with the shell components. -->
<nav aria-label="issuer navigation">[Issuer rail for {session.tenant.name}]</nav>
<header>[Topbar] <RoleSwitcher current="issuer" /></header>
<main>
	{@render children()}
</main>
<footer>[Footer]</footer>
