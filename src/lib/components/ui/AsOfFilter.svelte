<script lang="ts">
	import { formatDate } from '#lib/format.ts';

	// Figma: the "As of" date button on Cap Table (67:239) and Securities (69:284,
	// 69:287). The date picker it opens isn't drawn (open question 18), so this is
	// a plain date field.
	// A GET form: SvelteKit turns the submit into a client-side navigation to
	// `?as-of=...`. A GET form replaces the whole query string, so the page passes
	// the params to carry over in `keep` (for example the tab). Anything left out,
	// like `page`, resets.
	let { asOf, keep = {} }: { asOf: string | null; keep?: Record<string, string | null> } = $props();

	const hidden = $derived(Object.entries(keep).filter(([, value]) => value !== null));
</script>

<form method="GET" data-sveltekit-noscroll>
	{#each hidden as [name, value] (name)}
		<input type="hidden" {name} {value} />
	{/each}
	<label>
		[Calendar icon] As of {asOf ? formatDate(asOf) : '[Latest]'}
		<input type="date" name="as-of" value={asOf ?? ''} />
	</label>
	<button type="submit">Apply</button>
</form>

<style>
	form {
		display: flex;
		align-items: center;
		gap: 8px;
	}
</style>
