<script lang="ts">
	import { resolve } from '$app/paths';

	// Figma: `Section - Important disclosures` at the foot of Portfolio (40:526) and
	// Invest (44:342). Same copy on both. Static legal text.
</script>

<section aria-label="Important disclosures">
	<hr />
	<p>All investments involve risk and loss of principal</p>
	<p>[Disclosure: third-party market data and valuations]</p>
	<p>[Disclosure: balances, positions and returns are informational only]</p>
	<p>Information shown in this portal may:</p>
	<ul>
		<li>Lag behind issuer or transfer-agent records</li>
		<li>[Exclude holdings or cash movements not yet settled]</li>
		<li>[Use estimates where final figures aren't available]</li>
	</ul>
	<p>Past performance is not indicative of future results. [Rest of disclosure]</p>
	<p>[Disclosure: who offers the securities]</p>
	<p><a href={resolve('risk')}>Risk Disclosures</a></p>
</section>
