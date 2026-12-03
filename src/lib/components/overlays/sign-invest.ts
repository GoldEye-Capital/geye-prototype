import { invalidate } from '$app/navigation';
import { closeOverlay } from '#lib/overlay.ts';
import { INVESTMENTS_DEPENDENCY, signInvestment } from '#lib/stubs/investments.ts';

// Submit flow for Sign & Invest, same order as Deposit: write, refresh the
// lists that changed, then close (see the money actions decision).
export async function submitSignature(input: { id: string; fullName: string }): Promise<void> {
	await signInvestment(input);
	await invalidate(INVESTMENTS_DEPENDENCY);
	await closeOverlay();
}
