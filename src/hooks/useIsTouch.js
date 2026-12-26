import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const isTouch = () => window.matchMedia('(pointer: coarse)').matches;

// The prerendered HTML assumes touch, so the custom cursor only appears once JS can drive it.
export function useIsTouch() {
  return useSyncExternalStore(subscribe, isTouch, () => true);
}
