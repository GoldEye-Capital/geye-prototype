import { invalidate } from '$app/navigation';
import { closeOverlay } from '#lib/overlay.ts';
import { requestDeposit, WALLET_DEPENDENCY } from '#lib/stubs/wallet.ts';

// Submit flow for the Deposit dialog. Writes are called from the event handler
// (there's no server in this client-rendered app); reads stay in `load`.
// Order matters: nothing on screen changes until the stub resolves, then the
// wallet loads rerun, and only then does the dialog close.
export async function submitDeposit(input: { amount: number; fromAccount: string }): Promise<void> {
	await requestDeposit(input);
	await invalidate(WALLET_DEPENDENCY);
	await closeOverlay();
}
