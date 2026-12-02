<script lang="ts">
	import type { Snippet } from 'svelte';

	// Figma: the `Header` layer. Same in both portals; only the counts differ.
	let { children }: { children?: Snippet } = $props();
</script>

<header>
	<button type="button" aria-label="Search">[Search icon]</button>
	<div class="actions">
		<!-- Tasks has a dropdown arrow in Figma, but there's no frame for the dropdown. -->
		<button type="button">Tasks [Open task count]</button>
		<button type="button">Downloads [Ready download count]</button>
		<button type="button" aria-label="Notifications">[Bell icon] [Unread count]</button>
		{@render children?.()}
	</div>
</header>

<style>
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 8px;
	}
</style>
