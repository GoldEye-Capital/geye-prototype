<script lang="ts">
	import type { Snippet } from 'svelte';
	import { closeOverlay } from '#lib/overlay.ts';

	// The frame every dialog overlay shares: a modal <dialog> with a title and a
	// Close button (Figma: `Dialog` > `Header` > `Button - Close`, 167:594, 164:542).
	// Escape and Close both go through closeOverlay(), so they match Back.
	// `busy` blocks closing while a money action is pending.
	let {
		title,
		eyebrow,
		busy = false,
		children
	}: { title: string; eyebrow?: string; busy?: boolean; children: Snippet } = $props();

	const titleId = $props.id();

	// showModal() needs the element, so it runs in an attachment.
	function modal(node: HTMLDialogElement) {
		node.showModal();
		return () => node.close();
	}

	function oncancel(event: Event) {
		event.preventDefault();
		if (!busy) void closeOverlay();
	}
</script>

<dialog aria-labelledby={titleId} {oncancel} {@attach modal}>
	<header>
		<div>
			{#if eyebrow}<p>{eyebrow}</p>{/if}
			<h2 id={titleId}>{title}</h2>
		</div>
		<button type="button" aria-label="Close" disabled={busy} onclick={() => void closeOverlay()}>
			[Close icon]
		</button>
	</header>
	{@render children()}
</dialog>

<style>
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
	}
</style>
