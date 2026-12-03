<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import PlaceholderPagedList from '#lib/components/ui/PlaceholderPagedList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Order History</h1>
<p>
	[Not designed: Figma frame "Secondary Market-Order History (48:2)" is empty, shell only (open
	question 20)]
</p>

<section aria-label="Order History">
	<Await promise={data.list} label="orders">
		{#snippet children(list)}
			<PlaceholderPagedList {list} noun="orders" />
		{/snippet}
	</Await>
</section>
