<script lang="ts">
	import { resolve } from '$app/paths';
	import { closeOverlay } from '#lib/overlay.ts';

	// Figma: `Menu - Profile menu` in `Overlay-Profile menu` (170:578). Opened by
	// the sidebar account button; `?overlay=profile-menu`. A list of links rather
	// than an ARIA menu, because most items navigate. Escape closes it.
	// Shortcuts, Appearance and Language open things that aren't drawn (open question 31).

	function focusFirst(node: HTMLElement) {
		node.querySelector<HTMLElement>('a, button')?.focus();
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') void closeOverlay();
	}
</script>

<dialog open aria-label="Profile menu" {onkeydown} {@attach focusFirst}>
	<nav aria-label="Profile menu">
		<ul>
			<li><a href={resolve('investor/account')}>[User initials] Profile</a></li>
			<li><a href={resolve('investor/account/settings')}>[Icon] Settings</a></li>
			<li><a href={resolve('investor/account/documents')}>[Icon] Documents</a></li>
			<li><button type="button">[Icon] Shortcuts [?]</button></li>
			<li><button type="button">[Icon] Appearance [Chevron icon]</button></li>
			<li><button type="button">[Icon] Language [Chevron icon]</button></li>
			<!-- No auth in the prototype: Log out goes back to the login page. -->
			<li><a href={resolve('login')}>[Icon] Log out</a></li>
		</ul>
	</nav>
	<button type="button" onclick={() => void closeOverlay()}>[Close menu]</button>
</dialog>
