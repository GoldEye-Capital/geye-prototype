<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<!-- Figma: the `Footer - Footer` layer. Same in both portals. -->
<footer>
	<p>[Platform credit]</p>
	<nav aria-label="Legal">
		<a href={resolve('terms')}>Terms</a>
		<a href={resolve('privacy')}>Privacy</a>
		<a href={resolve('risk')}>Risk Disclosures</a>
	</nav>
</footer>

<style>
	footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	nav {
		display: flex;
		gap: 16px;
	}
</style>
