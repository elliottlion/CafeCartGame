//home!
//handles day progression and initial navigation
//This is the title screen: the first thing you see when the game opens.
//It only offers two choices:
//  New Game  -> character creation (StartScreen), then the House
//  Load Game -> reads the saved game from the phone, then goes straight to the House
import { useState, useCallback, useContext } from 'react';
import { View, Text, Image, Pressable, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import CharacterCreateContext, { STARTING_MONEY } from '../contexts/CharacterCreateContext';
import { getCharacterById } from '../data/characters';
import { loadGame, hasSavedGame } from '../storage/saveGame';

export default function Home({ navigation }) {
  //Functions from the shared character context, used to put a loaded save back into the game
  const { changeCharacterName, changeCustomizationBool, changeCharacterId, changeMoney, changeInventory } = useContext(CharacterCreateContext);

  //Is there a save on the phone? Starts false until we've checked.
  const [saveExists, setSaveExists] = useState(false);

  //useFocusEffect runs every time this screen comes into view (first open AND when you come
  //back to Home), so the Load Game button is always up to date after a new save is made.
  useFocusEffect(
    useCallback(() => {
      hasSavedGame().then(setSaveExists);
    }, [])
  );

  //New Game: if a save already exists, ask first, because finishing a new character replaces it.
  const startNewGame = () => {
    if (!saveExists) {
      navigation.navigate('StartScreen');
      return;
    }
    Alert.alert(
      'Start a new game?',
      'Your saved game will be replaced when you finish your new character.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'New Game', style: 'destructive', onPress: () => navigation.navigate('StartScreen') },
      ]
    );
  };

  //Load Game: read the save, copy it into the context so every screen can use it, then start in the House
  const continueGame = async () => {
    const save = await loadGame();
    if (!save) {
      //Shouldn't normally happen (the button is disabled without a save), but just in case
      Alert.alert('No saved game', 'Start a New Game first.');
      setSaveExists(false);
      return;
    }
    //Saves made before the "Choose your character" screen don't have a characterId
    //(they stored a picture of the old dress-up character instead), so they can't be loaded.
    if (!getCharacterById(save.characterId)) {
      Alert.alert('Old save', 'This save is from the old character creator. Start a New Game to pick a character.');
      return;
    }
    changeCharacterName(save.characterName);
    changeCharacterId(save.characterId);
    //?? means "use the right side if the left side is missing", so a save without cash still works
    changeMoney(save.money ?? STARTING_MONEY);
    changeInventory(save.inventory ?? {});
    changeCustomizationBool(true);
    navigation.navigate('House');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cafe Cart</Text>

      <Image
        source={require('../../assets/pngtree-coffee-cart-vector-png-image_13797154.png')}
        style={styles.cartImage}
        resizeMode="contain"
      />

      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={startNewGame}>
        <Text style={styles.buttonText}>New Game</Text>
      </Pressable>

      {/* disabled = can't be pressed; the faded style shows that there's nothing to load yet */}
      <Pressable
        disabled={!saveExists}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, !saveExists && styles.buttonDisabled]}
        onPress={continueGame}>
        <Text style={styles.buttonText}>Load Game</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDBA90',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 44,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cartImage: {
    width: '100%',
    height: '50%',
    marginBottom: 20,
  },
  button: {
    width: '70%',
    alignItems: 'center',
    paddingVertical: 12,
    marginVertical: 8,
    borderWidth: 5,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonDisabled: {
    opacity: 0.35,
  },
  buttonText: {
    fontSize: 30,
  },
});
