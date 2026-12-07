import { useContext, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';

const TOWN_IMAGE = require('../img/town.png');
const TOWN_IMAGE_ASPECT_RATIO = 96 / 32;

const Town = () => {
  const { data, data3 } = useContext(CharacterCreateContext);
  const name = data3 || 'Player';
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const mapWidth = Math.max(viewport.width, viewport.height * TOWN_IMAGE_ASPECT_RATIO);

  const handleLayout = ({ nativeEvent: { layout } }) => {
    setViewport((current) => {
      if (current.width === layout.width && current.height === layout.height) {
        return current;
      }
      return { width: layout.width, height: layout.height };
    });
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {viewport.height > 0 && (
        <ScrollView
          horizontal
          style={styles.mapViewport}
          contentContainerStyle={{ height: viewport.height }}
          showsHorizontalScrollIndicator={false}
        >
          <Image
            source={TOWN_IMAGE}
            style={{ width: mapWidth, height: viewport.height }}
            resizeMode="stretch"
          />
        </ScrollView>
      )}

      <View pointerEvents="none" style={styles.playerOverlay}>
        <View style={styles.player}>
          <Text style={styles.playerName}>{name}</Text>
          {data ? (
            <Image source={{ uri: data }} style={styles.playerImage} resizeMode="contain" />
          ) : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapViewport: {
    flex: 1,
  },
  playerOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 24,
  },
  player: {
    alignItems: 'center',
  },
  playerName: {
    position: 'absolute',
    bottom: '100%',
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowRadius: 3,
  },
  playerImage: {
    width: 150,
    height: 240,
  },
});

export default Town;
