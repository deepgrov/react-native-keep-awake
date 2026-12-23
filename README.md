# @frontia/react-native-keep-awake

Keep the screen awake while a React Native screen is in use.

- **iOS**: sets `UIApplication.idleTimerDisabled`
- **Android**: sets `FLAG_KEEP_SCREEN_ON` on the activity window, and sets it again when the activity is recreated. No permission is needed.
- Several components can hold the screen awake at once. It may sleep again after the last one lets go.

## Requirements

- React Native 0.76 or later with the New Architecture. CI builds the example app with React Native 0.89.1.
- iOS and Android only.

## Installation

```sh
yarn add @frontia/react-native-keep-awake
cd ios && pod install
```

Rebuild the app afterwards. This is a native module, so an over-the-air update alone cannot add it.

## Usage

```tsx
import { useKeepAwake } from '@frontia/react-native-keep-awake';

function PlayerScreen() {
  useKeepAwake();
  // ...
}
```

The screen stays awake while the component is mounted. A screen that stays mounted under another one keeps holding it, so pass the focus state when you use a navigation stack:

```tsx
import { useIsFocused } from '@react-navigation/native';

useKeepAwake(useIsFocused());
```

| API                                     | Description                                                                       |
| --------------------------------------- | --------------------------------------------------------------------------------- |
| `useKeepAwake(enabled?: boolean): void` | Keeps the screen awake while mounted and `enabled` is `true`. Defaults to `true`. |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
