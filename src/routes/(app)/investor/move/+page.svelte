<script lang="ts">
	import { openOverlay } from '#lib/overlay.ts';
</script>

<!--
	Figma: `More-Move` (55:2). No data is drawn: Linked accounts and Completed
	transfers show only their headings, so there's no `+page.ts` yet. Links whose
	destination isn't drawn point at `#not-designed`. Where the
	links go and what Withdraw and Transfer open aren't drawn (open question 22).
-->

<!-- Figma draws no page heading here. The h1 keeps the page outline for screen readers. -->
<h1>Move</h1>

<section aria-label="Move money">
	<button type="button" onclick={() => void openOverlay({ id: 'deposit' })}>
		[Deposit icon] Deposit
	</button>
	<button type="button">[Withdraw icon] Withdraw</button>
	<button type="button">[Transfer icon] Transfer</button>
</section>

<nav aria-label="Transfer options">
	<ul>
		<li>
			<a href="#not-designed">
				[Icon] Transfer accounts to FORZA
				<span>[Promotion text, for example a bonus offer]</span>
				[Chevron icon]
			</a>
		</li>
		<li><a href="#not-designed">[Icon] Send a wire transfer [Chevron icon]</a></li>
		<li><a href="#not-designed">[Icon] Manage direct deposits [Chevron icon]</a></li>
		<li><a href="#not-designed">[Icon] View your transfer limits [Chevron icon]</a></li>
	</ul>
</nav>

<section aria-labelledby="linked-heading">
	<header>
		<h2 id="linked-heading">Linked accounts</h2>
		<a href="#not-designed">Add New Account</a>
	</header>
	<p>[Linked account rows: not drawn]</p>
</section>

<section aria-labelledby="transfers-heading">
	<h2 id="transfers-heading">Completed transfers</h2>
	<p>[Description: details about your transfers, trades and other transactions]</p>
	<p>[Completed transfer rows: not drawn]</p>
</section>

<style>
	section[aria-label='Move money'] {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 12px;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
</style>
