<script lang="ts">
	import { page } from '$app/state';
	import { sectionHref, type SettingsGroup } from '#lib/settings-sections.ts';

	// Figma: `Navigation - Settings sections` (investor 61:181, issuer 85:215).
	// Links, because the section is in the URL.
	let { groups, current }: { groups: readonly SettingsGroup[]; current: string } = $props();
</script>

<nav aria-label="Settings sections">
	{#each groups as group (group.heading)}
		<section aria-label={group.heading}>
			<h2>{group.heading}</h2>
			<ul>
				{#each group.sections as section (section.id)}
					<li>
						<a
							href={sectionHref(page.url, groups, section.id)}
							aria-current={section.id === current ? 'page' : undefined}
						>
							[Icon] {section.label}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</nav>
