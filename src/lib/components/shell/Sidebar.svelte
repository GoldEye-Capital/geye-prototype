<script lang="ts">
	import { page } from '$app/state';
	import { currentState, isGroup, type NavLink, type Portal } from '#lib/nav.ts';
	import { session } from '#lib/session.svelte.ts';

	// Figma: `Navigation - Investor navigation` and `Navigation - Issuer navigation`.
	// One component for both portals; the items come from nav.ts.
	let { portal }: { portal: Portal } = $props();
</script>

{#snippet link(item: NavLink, withIcon: boolean)}
	<a href={item.href} aria-current={currentState(item.href, page.url.pathname)}>
		{#if withIcon}[Icon]{/if}
		{item.label}
		{#if item.count}[Count]{/if}
	</a>
{/snippet}

<nav aria-label={portal.label}>
	<div class="brand">
		<a href={portal.home}>[Club logo] {session.tenant.name} {portal.label}</a>
	</div>

	<div class="sections">
		{#each portal.sections as section, i (i)}
			<section>
				{#if section.heading}<h2>{section.heading}</h2>{/if}
				<ul>
					{#each section.items as item (item.label)}
						<li>
							{#if isGroup(item)}
								<!-- Figma draws the group label as a link, but there's no page for it. Open question 9. -->
								<span>[Icon] {item.label}</span>
								<ul>
									{#each item.links as child (child.href)}
										<li>{@render link(child, false)}</li>
									{/each}
								</ul>
							{:else}
								{@render link(item, true)}
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>

	<!-- Opens the Profile menu overlay (phase 7). -->
	<button type="button" class="account">[User initials] [User name] [Account type]</button>
</nav>

<style>
	nav {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 256px;
		height: 100%;
	}

	.sections {
		display: flex;
		flex-direction: column;
		gap: 8px;
		flex: 1;
	}

	ul {
		display: flex;
		flex-direction: column;
	}
</style>
