<script lang="ts">
	// Figma: the dismissible intro box (69:217). Dismissing only hides it on this
	// visit: local state. Whether it should stay dismissed isn't drawn (open question 26).
	let dismissed = $state(false);
</script>

{#if !dismissed}
	<section role="note" aria-label="About securities">
		<p><strong>[Intro: Securities tracks each revenue-unit class the club offers]</strong></p>
		<ol>
			<li>[Each security is a revenue-unit class]</li>
			<li>[Outstanding units and capital raised roll up from the cap table]</li>
			<li>[Distributions paid to date and next payout dates]</li>
			<li>[Use this table to compare classes side by side]</li>
			<li>[Export the breakdown when you need a snapshot]</li>
		</ol>
		<button type="button">Learn More</button>
		<button type="button" aria-label="Dismiss" onclick={() => (dismissed = true)}>
			[Close icon]
		</button>
	</section>
{/if}
