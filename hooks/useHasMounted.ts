import { useSyncExternalStore } from "react";

// The cart is saved in localStorage, which only exists in the browser.
// The server always renders an empty cart, so we wait until the page is
// running in the browser before showing cart numbers (avoids a hydration error).
const subscribe = () => () => {};

export function useHasMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true, // in the browser
    () => false, // on the server
  );
}
