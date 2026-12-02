// Prototype only. Lets reviewers see the loading, empty and error states
// without changing code. Set from the dev control in the top bar.

export type StubMode = 'normal' | 'slow' | 'empty' | 'error';

export const stubModes: StubMode[] = ['normal', 'slow', 'empty', 'error'];

export const stubSettings = $state<{ mode: StubMode }>({ mode: 'normal' });
