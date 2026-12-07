import { useContext, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';

const TOWN_IMAGE = require('../img/town.png');
const TOWN_IMAGE_WIDTH = 96;
const TOWN_IMAGE_HEIGHT = 32;
const TOWN_IMAGE_ASPECT_RATIO = TOWN_IMAGE_WIDTH / TOWN_IMAGE_HEIGHT;
const STARTING_MAP_X = 64.1;

const Town = ({ navigation }) => {
  const { data, data3 } = useContext(CharacterCreateContext);
  const name = data3 || 'Player';
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [scrollX, setScrollX] = useState(0);
  const scrollViewRef = useRef(null);
  const initialScrollApplied = useRef(false);
  const mapWidth = Math.max(viewport.width, viewport.height * TOWN_IMAGE_ASPECT_RATIO);
  const playerMapX = viewport.height > 0
    ? ((scrollX + viewport.width / 2) * TOWN_IMAGE_WIDTH) / mapWidth
    : 0;
  const enterDestination =
    playerMapX >= 6 && playerMapX <= 10
      ? { route: 'Park', label: 'Go to Park', accessibilityLabel: 'Go to Park' }
      : playerMapX >= 28 && playerMapX <= 40
        ? { route: 'Grocery', label: 'Enter', accessibilityLabel: 'Enter grocery store' }
        : playerMapX >= 61 && playerMapX <= 67
          ? { route: 'House', label: 'Enter', accessibilityLabel: 'Enter house' }
          : null;

  const handleContentSizeChange = (contentWidth) => {
    if (initialScrollApplied.current) {
      return;
    }

    const maxScrollX = Math.max(0, contentWidth - viewport.width);
    const initialScrollX = Math.max(
      0,
      Math.min(
        maxScrollX,
        (STARTING_MAP_X * contentWidth) / TOWN_IMAGE_WIDTH - viewport.width / 2
      )
    );

    initialScrollApplied.current = true;
    scrollViewRef.current?.scrollTo({ x: initialScrollX, y: 0, animated: false });
    setScrollX(initialScrollX);
  };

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
          ref={scrollViewRef}
          horizontal
          style={styles.mapViewport}
          contentContainerStyle={{ height: viewport.height }}
          showsHorizontalScrollIndicator={false}
          onScroll={(event) => setScrollX(event.nativeEvent.contentOffset.x)}
          scrollEventThrottle={16}
          onContentSizeChange={handleContentSizeChange}
        >
          <Image
            source={TOWN_IMAGE}
            style={{ width: mapWidth, height: viewport.height }}
            resizeMode="stretch"
          />
        </ScrollView>
      )}

      {viewport.height > 0 && (
        <View pointerEvents="none" style={styles.coordinates}>
          <Text style={styles.coordinatesText}>
            Map X: {(((scrollX + viewport.width / 2) * TOWN_IMAGE_WIDTH) / mapWidth).toFixed(1)}
            {'  '}
            Map Y: {(((viewport.height - 24) * TOWN_IMAGE_HEIGHT) / viewport.height).toFixed(1)}
          </Text>
        </View>
      )}

      <View pointerEvents="none" style={styles.playerOverlay}>
        <View style={styles.player}>
          <Text style={styles.playerName}>{name}</Text>
          {data ? (
            <Image source={{ uri: data }} style={styles.playerImage} resizeMode="contain" />
          ) : null}
        </View>
      </View>

      {enterDestination && (
        <View pointerEvents="box-none" style={styles.enterOverlay}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={enterDestination.accessibilityLabel}
            onPress={() => navigation.navigate(enterDestination.route)}
            style={({ pressed }) => [styles.enterButton, pressed && styles.enterButtonPressed]}
          >
            <Text style={styles.enterButtonText}>{enterDestination.label}</Text>
          </Pressable>
        </View>
      )}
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
  coordinates: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 2,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  coordinatesText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  enterOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  enterButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderWidth: 3,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  enterButtonPressed: {
    opacity: 0.6,
  },
  enterButtonText: {
    fontSize: 24,
  },
});

export default Town;
