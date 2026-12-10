import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GameStateContext from '../contexts/GameStateContext';

export default function TopBar() {
  const { day, money } = useContext(GameStateContext);
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="none" style={styles.position}>
      <View style={[styles.bar, { paddingTop: insets.top + 6 }]}>
        <Text style={styles.label}>Day {day}</Text>
        <Text style={styles.label}>${money.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  position: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 5,
  },
  bar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderColor: '#D28A8C',
    backgroundColor: '#FDBA90',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
