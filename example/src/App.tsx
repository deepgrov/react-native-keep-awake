import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { useKeepAwake } from '@frontia/react-native-keep-awake';

export default function App() {
  const [enabled, setEnabled] = useState(true);

  useKeepAwake(enabled);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {enabled ? 'Keep awake: ON' : 'Keep awake: OFF'}
      </Text>
      <Switch
        testID="keep-awake-switch"
        value={enabled}
        onValueChange={setEnabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: '#ffffff',
  },
  label: {
    fontSize: 16,
    color: '#111111',
  },
});
