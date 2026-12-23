import { useEffect } from 'react';
import { holdKeepAwake } from './keep-awake-holders';

/**
 * Keeps the screen awake while the calling component is mounted and `enabled`
 * is true. Several components can use it at the same time; the screen may
 * sleep again after the last one unmounts or turns it off.
 */
export function useKeepAwake(enabled: boolean = true): void {
  useEffect(() => (enabled ? holdKeepAwake() : undefined), [enabled]);
}
