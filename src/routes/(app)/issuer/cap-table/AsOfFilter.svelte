<script lang="ts">
	import { formatDate } from '#lib/format.ts';
	import { viewParam, type CapTableView } from './params.ts';

	// Figma: the "As of October 5, 2026" button (67:239). The date picker it opens
	// isn't drawn (open question 18), so this is a plain date field.
	// A GET form: SvelteKit turns the submit into a client-side navigation to
	// `?as-of=...`. Only `view` is carried over, so `page` resets.
	let { asOf, view }: { asOf: string | null; view: CapTableView } = $props();

	const keepView = $derived(viewParam(view));
</script>

<form method="GET" data-sveltekit-noscroll>
	{#if keepView}
		<input type="hidden" name="view" value={keepView} />
	{/if}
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
