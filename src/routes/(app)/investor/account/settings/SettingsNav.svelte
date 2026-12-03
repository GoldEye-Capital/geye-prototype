<script lang="ts">
	import { page } from '$app/state';
	import { sectionHref, settingsGroups, type SettingsSection } from './params.ts';

	// Figma: `Navigation - Settings sections` (61:181). Links, because the section is in the URL.
	let { current }: { current: SettingsSection } = $props();
</script>

<nav aria-label="Settings sections">
	{#each settingsGroups as group (group.heading)}
		<section aria-label={group.heading}>
			<h2>{group.heading}</h2>
			<ul>
				{#each group.sections as section (section.id)}
					<li>
						<a
							href={sectionHref(page.url, section.id)}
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
