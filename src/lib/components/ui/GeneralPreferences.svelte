<script lang="ts">
	import type { Preferences } from '#lib/stubs/settings.ts';

	// Figma: `General preferences` (investor 61:330, issuer 85:354). Each button opens a picker that isn't
	// drawn (open question 23).
	let { preferences }: { preferences: Preferences } = $props();
</script>

<ul>
	<li>
		<button type="button">[Icon] Change language <small>{preferences.language}</small></button>
	</li>
	<li>
		<button type="button">[Icon] Change currency <small>{preferences.currency}</small></button>
	</li>
	<li>
		<button type="button">
			[Icon] Inactivity timeout <small>{preferences.inactivityTimeoutMinutes} minutes</small>
		</button>
	</li>
	<li><button type="button">[Icon] Appearance <small>{preferences.appearance}</small></button></li>
</ul>
