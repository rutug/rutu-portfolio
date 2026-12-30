import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** `read()` in the browser, `fallback` on the server and during hydration. `read` must return a primitive. */
export const useClientValue = (read, fallback) => useSyncExternalStore(subscribe, read, () => fallback);
