// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			/** Set on the history entry an overlay was opened into, so Close can go back. */
			overlayOpened?: boolean;
		}
		// interface Platform {}
	}
}

export {};
