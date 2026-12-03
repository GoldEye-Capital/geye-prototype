<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<!--
	Figma: `More-Help & Support` (57:2). Static content, so no `+page.ts`.
	Where Help Center, support chats and Contact Support go isn't drawn, so those
	links point at `#not-designed`
	(open question 22).
-->

<!-- Figma draws no page heading here. The h1 keeps the page outline for screen readers. -->
<h1>Help & Support</h1>

<section aria-labelledby="support-heading">
	<h2 id="support-heading">Support tools</h2>
	<ul>
		<li><a href="#not-designed">[? icon] Help Center [Chevron icon]</a></li>
		<li><a href="#not-designed">[Chat icon] Your support chats [Chevron icon]</a></li>
		<li><a href={resolve('risk')}>[i icon] Disclosures [Chevron icon]</a></li>
	</ul>
	<button type="button">Contact Support</button>
</section>
