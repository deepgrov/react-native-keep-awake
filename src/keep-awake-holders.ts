import NativeKeepAwake from './NativeFrontiaReactNativeKeepAwake';

let holders = 0;

/**
 * Keeps the screen awake until the returned function is called.
 *
 * Holders are counted, so the screen may sleep again only after every holder
 * has released it. Releasing twice counts once.
 */
export function holdKeepAwake(): () => void {
  holders += 1;
  if (holders === 1) NativeKeepAwake.setKeepAwake(true);

  let released = false;
  return () => {
    if (released) return;
    released = true;
    holders -= 1;
    if (holders === 0) NativeKeepAwake.setKeepAwake(false);
  };
}
