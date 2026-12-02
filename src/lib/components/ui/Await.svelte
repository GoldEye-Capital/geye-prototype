<script lang="ts" generics="T">
	import { invalidateAll } from '$app/navigation';
	import type { Snippet } from 'svelte';

	// Plan question 13: the one place that decides what a section shows while its
	// data loads or after it fails. The page wraps each section in one of these, so
	// skeletons stay inside the content area and the shell never blinks.
	// Empty states are not handled here: each section knows its own empty message.
	let {
		promise,
		label,
		children
	}: {
		promise: Promise<T>;
		/** What is loading, for the placeholder text. */
		label: string;
		children: Snippet<[T]>;
	} = $props();
</script>

{#await promise}
	<div aria-busy="true">[Loading skeleton: {label}]</div>
{:then value}
	{@render children(value)}
{:catch}
	<div role="alert">
		<p>[Error: couldn't load {label}]</p>
		<button type="button" onclick={() => invalidateAll()}>Retry</button>
	</div>
{/await}
