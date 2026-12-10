//The player's house: where a New Game or Load Game starts.
//The exit door button leads outside to Town.
import { Image, Pressable, StyleSheet, View } from 'react-native';
import PlayerCharacter from '../components/PlayerCharacter';
import { handleEndOfDay } from '../components/Day';
export default function House({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../img/home.png')}
        style={styles.background}
        resizeMode="cover"
      />

      {/* The player's character. bottomOffset lifts it so it stands above the EXIT button */}
      <PlayerCharacter bottomOffset={60} />
      
      {/* This row stretches across the whole screen (left: 0, right: 0) and centers what's inside it,
          so the exit button sits in the middle on every phone size */}
      <View style={styles.exitRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go outside to Town"
          //popTo goes BACK to the Town you came from (instead of stacking a new one on top),
          //and exitFrom tells Town to put you in front of this building
          onPress={() => navigation.popTo('Town', { exitFrom: 'House' })}
          style={({ pressed }) => [styles.exitButton, pressed && styles.exitButtonPressed]}>
          <Image
            source={require('../img/exit.png')}
            style={styles.exitButtonImage}
            resizeMode="contain"
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  exitRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 20,
    alignItems: 'center',
    zIndex: 1,
  },
  exitButton: {
    width: 100,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exitButtonPressed: {
    opacity: 0.6,
  },
  exitButtonImage: {
    width: 80,
    height: 32,
  },
});
