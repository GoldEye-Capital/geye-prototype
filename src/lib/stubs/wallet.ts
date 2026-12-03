import { delay } from './delay.ts';
import { eur, type Money } from './money.ts';

// The investor's cash wallet. Shown on Portfolio (40:577) and Invest (44:285).

export type Wallet = { available: Money };

export function getWallet(): Promise<Wallet> {
	return delay({ available: eur(500) });
}
