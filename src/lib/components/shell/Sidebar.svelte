<script lang="ts">
	import { page } from '$app/state';
	import { currentState, isGroup, type NavLink, type Portal } from '#lib/nav.ts';
	import { session } from '#lib/session.svelte.ts';
	import { isGroupOpen, shell, toggleCollapsed, toggleGroup } from './shell-state.svelte.ts';

	// Figma: `Navigation - Investor navigation` and `Navigation - Issuer navigation`.
	// One component for both portals; the items come from nav.ts.
	// Collapsed shows icons only. Figma has no collapsed design (open question 11).
	// `onaccount` opens the Profile menu. The issuer has no Profile menu frame
	// (open question 5), so the issuer layout doesn't pass it yet.
	let {
		portal,
		onaccount,
		accountOpen = false
	}: { portal: Portal; onaccount?: () => void; accountOpen?: boolean } = $props();
</script>

{#snippet link(item: NavLink, withIcon: boolean)}
	<a
		href={item.href}
		aria-current={currentState(item.href, page.url.pathname)}
		aria-label={shell.collapsed ? item.label : undefined}
	>
		{#if withIcon}[Icon]{/if}
		{#if !shell.collapsed}
			{item.label}
			{#if item.count}[Count]{/if}
		{/if}
	</a>
{/snippet}

<nav aria-label={portal.label} class={{ collapsed: shell.collapsed }}>
	<div class="brand">
		<a href={portal.home} aria-label={shell.collapsed ? portal.label : undefined}>
			[Club logo]
			{#if !shell.collapsed}{session.tenant.name} {portal.label}{/if}
		</a>
		<button
			type="button"
			aria-label={shell.collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
			aria-expanded={!shell.collapsed}
			onclick={toggleCollapsed}
		>
			[Collapse icon]
		</button>
	</div>

	<div class="sections">
		{#each portal.sections as section, i (i)}
			<section>
				{#if section.heading && !shell.collapsed}<h2>{section.heading}</h2>{/if}
				<ul>
					{#each section.items as item (item.label)}
						<li>
							{#if isGroup(item)}
								{@const open = isGroupOpen(item.id) && !shell.collapsed}
								<!-- Figma draws the group label as a link, but there's no page for it. Open question 9. -->
								<span>
									[Icon] {#if !shell.collapsed}{item.label}{/if}
								</span>
								{#if !shell.collapsed}
									<button
										type="button"
										aria-label="{open ? 'Hide' : 'Show'} {item.label}"
										aria-expanded={open}
										aria-controls="nav-group-{item.id}"
										onclick={() => toggleGroup(item.id)}
									>
										[Chevron]
									</button>
								{/if}
								<ul id="nav-group-{item.id}" hidden={!open}>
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

	<button
		type="button"
		aria-label={shell.collapsed ? 'Account' : undefined}
		aria-haspopup={onaccount ? 'true' : undefined}
		aria-expanded={onaccount ? accountOpen : undefined}
		onclick={onaccount}
	>
		[User initials]
		{#if !shell.collapsed}[User name] [Account type]{/if}
	</button>
</nav>

<style>
	nav {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 256px;
		height: 100%;
	}

	nav.collapsed {
		width: auto;
	}

	.brand {
		display: flex;
		justify-content: space-between;
		align-items: center;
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

	ul[hidden] {
		display: none;
	}
</style>
