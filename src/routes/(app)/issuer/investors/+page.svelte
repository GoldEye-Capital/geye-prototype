<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import PlaceholderPagedList from '#lib/components/ui/PlaceholderPagedList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Investors</h1>
<p>[Not designed: Figma frame "Investors (93:427)" is empty, shell only (open question 20)]</p>

<section aria-label="Investors">
	<Await promise={data.list} label="investors">
		{#snippet children(list)}
			<PlaceholderPagedList {list} noun="investors" />
		{/snippet}
	</Await>
</section>
