import { useContext } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
//useSafeAreaInsets tells us how much room the iPhone home bar takes, so the feet aren't hidden under it
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import { getCharacterById } from '../data/characters';

//All the character pictures are 512 x 768 pixels, so width is 2/3 of the height
const CHARACTER_ASPECT_RATIO = 512 / 768;

//The pictures have empty see-through space above the head (about 20% of the picture).
//We pull the name down by that much so it sits just above the hair instead of floating in the air.
const EMPTY_SPACE_ABOVE_HEAD = 0.19;

export default function PlayerCharacter({ bottomOffset = 0, height = 420 }) {
  //characterId = which character was picked (like "bradley"), data3 = the character name
  const { characterId, data3 } = useContext(CharacterCreateContext);
  const insets = useSafeAreaInsets();
  const name = data3 || 'Player';

  //Look up the picture for the picked character
  const character = getCharacterById(characterId);

  return (
    //pointerEvents="none" lets taps pass straight through the character to buttons underneath
    <View pointerEvents="none" style={[styles.overlay, { paddingBottom: insets.bottom + 8 + bottomOffset }]}>
      {/* A negative marginBottom pulls the picture up underneath the name, over the empty space */}
      <Text style={[styles.name, character && { marginBottom: -height * EMPTY_SPACE_ABOVE_HEAD }]}>{name}</Text>
      {/* No character picked (shouldn't happen)? Then just the name shows */}
      {character ? (
        <Image
          source={character.source}
          style={{ height, aspectRatio: CHARACTER_ASPECT_RATIO }}
          resizeMode="contain"
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowRadius: 3,
    marginBottom: 2,
    zIndex: 1, //keep the name on top of the picture
  },
});
