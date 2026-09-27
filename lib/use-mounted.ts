import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * false during SSR and hydration, true once running in the browser — without
 * the setState-in-effect pattern (flagged by react-hooks/set-state-in-effect).
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
