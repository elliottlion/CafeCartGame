import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
//useSafeAreaInsets tells us how much room the notch / home bar take up, so the button isn't hidden under them
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PlayerCharacter from '../components/PlayerCharacter';

const TOWN_IMAGE = require('../img/town.png');
const TOWN_IMAGE_ASPECT_RATIO = 96 / 32;

const Town = ({ navigation }) => {
  const insets = useSafeAreaInsets();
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

      {/* The player's character, standing at the bottom of the screen */}
      <PlayerCharacter />

      {/* Town hides the header bar, so this button is the on-screen way out: it opens the location picker */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Choose where to go"
        onPress={() => navigation.navigate('Locations')}
        style={({ pressed }) => [styles.mapButton, { top: insets.top + 10 }, pressed && styles.mapButtonPressed]}
      >
        <Text style={styles.mapButtonText}>Where to?</Text>
      </Pressable>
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
  mapButton: {
    position: 'absolute',
    left: 16,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 4,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  mapButtonPressed: {
    opacity: 0.6,
  },
  mapButtonText: {
    fontSize: 20,
  },
});

export default Town;
