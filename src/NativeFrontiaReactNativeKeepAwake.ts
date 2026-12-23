import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  setKeepAwake(enabled: boolean): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  'FrontiaReactNativeKeepAwake'
);
