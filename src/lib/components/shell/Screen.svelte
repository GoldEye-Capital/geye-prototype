<script lang="ts">
	import type { Snippet } from 'svelte';

	// Page frame for both portals (Figma: the `Body` layer of every screen frame).
	// Sidebar on the left, topbar above the content, footer across the full width.
	let {
		sidebar,
		topbar,
		footer,
		children
	}: { sidebar: Snippet; topbar: Snippet; footer: Snippet; children: Snippet } = $props();
</script>

<div class="screen">
	<div class="sidebar">{@render sidebar()}</div>
	<div class="topbar">{@render topbar()}</div>
	<main>{@render children()}</main>
	<div class="footer">{@render footer()}</div>
</div>

<style>
	.screen {
		display: grid;
		grid-template-columns: auto 1fr;
		grid-template-rows: auto 1fr auto;
		grid-template-areas:
			'sidebar topbar'
			'sidebar main'
			'footer footer';
		min-height: 100dvh;
	}

	.sidebar {
		grid-area: sidebar;
	}

	.topbar {
		grid-area: topbar;
	}

	main {
		grid-area: main;
	}

	.footer {
		grid-area: footer;
	}
</style>
