import { useContext, useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
//useSafeAreaInsets tells us how much room the iPhone home bar takes, so the feet aren't hidden under it
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CharacterCreateContext from '../contexts/CharacterCreateContext';

export default function PlayerCharacter({ bottomOffset = 0, height = 420 }) {
  //data = the character picture, data3 = the character name
  const { data, data3 } = useContext(CharacterCreateContext);
  const insets = useSafeAreaInsets();
  const name = data3 || 'Player';

  const [aspectRatio, setAspectRatio] = useState(0.9);
  useEffect(() => {
    if (!data) return;
    Image.getSize(data, (width, height) => setAspectRatio(width / height), () => {});
  }, [data]);

  return (
    //pointerEvents="none" lets taps pass straight through the character to buttons underneath
    <View pointerEvents="none" style={[styles.overlay, { paddingBottom: insets.bottom + 8 + bottomOffset }]}>
      <Text style={styles.name}>{name}</Text>
      {/* No picture yet (e.g. an old save)? Then just the name shows */}

    {/*   {data ? (  <Image source={{ uri: data }} style={{ height, aspectRatio }} resizeMode="contain" />) : null} */}
 {/*  <Image source={require('../img/Bradley-1.png.png')} style={{ height, aspectRatio: 2 / 3 }} resizeMode="contain"/>*/}
 <Image source={require('../img/Ignacio.png')} style={{ height, aspectRatio: 2 / 3 }} resizeMode="contain"/>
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
  },
});
