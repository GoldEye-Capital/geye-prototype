<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { Security } from '#lib/stubs/securities.ts';

	// Figma: `Summary` (172:233). Uses the security the page already loaded.
	let { security }: { security: Security } = $props();
</script>

<section aria-labelledby="summary-heading">
	<h2 id="summary-heading">Summary</h2>
	<dl>
		<div>
			<dt>Code</dt>
			<dd>{security.code}</dd>
		</div>
		<div>
			<dt>Status</dt>
			<dd>{security.status}</dd>
		</div>
		<div>
			<dt>Class</dt>
			<dd>{security.name}</dd>
		</div>
		<div>
			<dt>Unit price</dt>
			<dd>{formatMoney(security.unitPrice)}</dd>
		</div>
		<div>
			<dt>Outstanding</dt>
			<dd>{formatNumber(security.outstanding)}</dd>
		</div>
		<div>
			<dt>
				Holders
				<button type="button" aria-label="Unique holders of this security.">[?]</button>
			</dt>
			<dd>{formatNumber(security.holders)}</dd>
		</div>
	</dl>
</section>

<style>
	dl {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 16px;
	}
</style>
