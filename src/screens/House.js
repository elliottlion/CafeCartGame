//The player's house: where a New Game or Load Game starts.
//The exit door button leads outside to Town.
import { useContext, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PlayerCharacter from '../components/PlayerCharacter';
import TopBar from '../components/TopBar';
import { getNextDay } from '../components/Day';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import GameStateContext from '../contexts/GameStateContext';
import { saveGame } from '../storage/saveGame';

export default function House({ navigation }) {
  const insets = useSafeAreaInsets();
  const { data3: characterName, characterId } = useContext(CharacterCreateContext);
  const { day, money, inventory, changeDay } = useContext(GameStateContext);
  const [isSleeping, setIsSleeping] = useState(false);

  const sleep = async () => {
    if (isSleeping) return;
    setIsSleeping(true);

    const nextDay = getNextDay(day);
    const saved = await saveGame({ characterName, characterId, day: nextDay, money, inventory });
    setIsSleeping(false);

    if (!saved) {
      Alert.alert('Save failed', 'The new day could not be saved. Please try again.');
      return;
    }

    changeDay(nextDay);
  };

  return (
    <View style={styles.container}>
      <TopBar />
      <Image
        source={require('../img/home.png')}
        style={styles.background}
        resizeMode="cover"
      />

      {/* The player's character. bottomOffset lifts it so it stands above the EXIT button */}
      <PlayerCharacter bottomOffset={60} />

      <View style={[styles.sleepRow, { top: insets.top + 70 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sleep and start the next day"
          disabled={isSleeping}
          onPress={sleep}
          style={({ pressed }) => [
            styles.sleepButton,
            (pressed || isSleeping) && styles.buttonPressed,
          ]}
        >
          <Text style={styles.sleepButtonText}>{isSleeping ? 'Saving...' : 'Sleep'}</Text>
        </Pressable>
      </View>
      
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
  sleepRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  sleepButton: {
    minWidth: 120,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 4,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  sleepButtonText: {
    fontSize: 22,
  },
  buttonPressed: {
    opacity: 0.6,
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
