<script lang="ts">
	import RoleSwitcher from '#lib/components/dev/RoleSwitcher.svelte';
	import StubModeSwitcher from '#lib/components/dev/StubModeSwitcher.svelte';
	import Footer from '#lib/components/shell/Footer.svelte';
	import Screen from '#lib/components/shell/Screen.svelte';
	import Sidebar from '#lib/components/shell/Sidebar.svelte';
	import Topbar from '#lib/components/shell/Topbar.svelte';
	import Await from '#lib/components/ui/Await.svelte';
	import DepositForm from '#lib/components/overlays/DepositForm.svelte';
	import OverlayDialog from '#lib/components/overlays/OverlayDialog.svelte';
	import ProfileMenu from '#lib/components/overlays/ProfileMenu.svelte';
	import SignInvestForm from '#lib/components/overlays/SignInvestForm.svelte';
	import { navFor } from '#lib/nav.ts';
	import { closeOverlay, openOverlay } from '#lib/overlay.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	// A pending money action blocks closing its dialog.
	let busy = $state(false);

	// The account button toggles the Profile menu.
	function toggleProfileMenu() {
		void (data.overlay?.id === 'profile-menu'
			? closeOverlay()
			: openOverlay({ id: 'profile-menu' }));
	}
</script>

<Screen>
	{#snippet sidebar()}
		<Sidebar
			portal={navFor('investor')}
			onaccount={toggleProfileMenu}
			accountOpen={data.overlay?.id === 'profile-menu'}
		/>
	{/snippet}
	{#snippet topbar()}
		<Topbar><StubModeSwitcher /><RoleSwitcher current="investor" /></Topbar>
	{/snippet}
	{#snippet footer()}
		<Footer />
	{/snippet}
	{@render children()}
</Screen>

<!-- Overlays render over any investor page; which one is open comes from the URL. -->
{#if data.overlay?.id === 'profile-menu'}
	<ProfileMenu />
{:else if data.overlay?.id === 'deposit' && data.deposit}
	<OverlayDialog title="Deposit" {busy}>
		<Await promise={data.deposit} label="deposit form">
			{#snippet children(deposit)}
				<DepositForm
					accounts={deposit.accounts}
					wallet={deposit.wallet}
					onbusy={(value) => (busy = value)}
				/>
			{/snippet}
		</Await>
	</OverlayDialog>
{:else if data.overlay?.id === 'sign-invest' && data.investment}
	<!-- Figma draws this one as a full-height panel on the right, not a centred dialog. -->
	<OverlayDialog eyebrow="Step 02: Sign & Invest" title="Review & Sign" {busy}>
		<Await promise={data.investment} label="investment">
			{#snippet children(investment)}
				<SignInvestForm {investment} onbusy={(value) => (busy = value)} />
			{/snippet}
		</Await>
	</OverlayDialog>
{/if}
