<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { stubModes, stubSettings, type StubMode } from '#lib/stubs/mode.svelte.ts';

	// Prototype tool, not a Figma component. Switches every stub to slow, empty or
	// error, then reloads the page data so reviewers can see each state.
	function change(event: Event & { currentTarget: HTMLSelectElement }) {
		stubSettings.mode = event.currentTarget.value as StubMode;
		void invalidateAll();
	}
</script>

<label>
	[Prototype only] Stub data
	<select value={stubSettings.mode} onchange={change}>
		{#each stubModes as mode (mode)}
			<option value={mode}>{mode}</option>
		{/each}
	</select>
</label>
