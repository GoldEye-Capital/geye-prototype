<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import PlaceholderPagedList from '#lib/components/ui/PlaceholderPagedList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Transfer History</h1>
<p>
	[Not designed: Figma frame "Secondary Market-Transfer History (50:2)" is empty, shell only (open
	question 20)]
</p>

<section aria-label="Transfer History">
	<Await promise={data.list} label="transfers">
		{#snippet children(list)}
			<PlaceholderPagedList {list} noun="transfers" />
		{/snippet}
	</Await>
</section>
