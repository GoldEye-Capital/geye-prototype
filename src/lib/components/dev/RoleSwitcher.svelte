<script lang="ts">
	import { homeFor, otherRole, session, type Role } from '#lib/session.svelte.ts';

	// Prototype tool, not a Figma component. Lets reviewers jump between the two portals.
	let { current }: { current: Role } = $props();

	const next = $derived(otherRole(current));
</script>

<a href={homeFor(next)} onclick={() => (session.role = next)}>
	[Prototype only] Switch to {next} portal
</a>
