<script lang="ts">
	import { page } from '$app/state';
	import { homeFor } from '#lib/session.svelte.ts';

	// Page-level errors (a load that throws, an unknown id) render here, inside the
	// investor shell. Section-level errors are handled by ui/Await.svelte.
</script>

<h1>{page.status}</h1>
<p>{page.error?.message ?? '[Error message]'}</p>
<a href={homeFor('investor')}>[Back to portal home]</a>
