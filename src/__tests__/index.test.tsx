import { beforeEach, expect, it, jest } from '@jest/globals';
import { holdKeepAwake } from '../keep-awake-holders';

const mockSetKeepAwake = jest.fn();

jest.mock('../NativeFrontiaReactNativeKeepAwake', () => ({
  __esModule: true,
  default: {
    setKeepAwake: (enabled: boolean) => mockSetKeepAwake(enabled),
  },
}));

beforeEach(() => {
  mockSetKeepAwake.mockClear();
});

it('turns the native flag on and off for a single holder', () => {
  const release = holdKeepAwake();
  expect(mockSetKeepAwake.mock.calls).toEqual([[true]]);

  release();
  expect(mockSetKeepAwake.mock.calls).toEqual([[true], [false]]);
});

it('stays on until the last holder releases', () => {
  const releaseFirst = holdKeepAwake();
  const releaseSecond = holdKeepAwake();

  releaseFirst();
  expect(mockSetKeepAwake.mock.calls).toEqual([[true]]);

  releaseSecond();
  expect(mockSetKeepAwake.mock.calls).toEqual([[true], [false]]);
});

it('counts a repeated release once', () => {
  const releaseFirst = holdKeepAwake();
  const releaseSecond = holdKeepAwake();

  releaseFirst();
  releaseFirst();
  expect(mockSetKeepAwake.mock.calls).toEqual([[true]]);

  releaseSecond();
  expect(mockSetKeepAwake.mock.calls).toEqual([[true], [false]]);
});
