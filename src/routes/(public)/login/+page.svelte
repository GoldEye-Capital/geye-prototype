<script lang="ts">
	import { homeFor, session } from '#lib/session.svelte.ts';
</script>

<!-- No Figma design yet (open question 1). Login is one "Continue" link, no form. -->
<main>
	<h1>[Log in]</h1>
	<a href={homeFor(session.role)}>Continue</a>
</main>
