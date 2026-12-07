import { useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PlayerCharacter from '../components/PlayerCharacter';

const TOWN_IMAGE = require('../img/Townlarge.png');
const MAP_COORDINATE_SCALE = 8;
const TOWN_IMAGE_WIDTH = 96 * MAP_COORDINATE_SCALE;
const TOWN_IMAGE_HEIGHT = 32 * MAP_COORDINATE_SCALE;
const TOWN_IMAGE_ASPECT_RATIO = TOWN_IMAGE_WIDTH / TOWN_IMAGE_HEIGHT;
const STARTING_MAP_X = 64.1 * MAP_COORDINATE_SCALE;
const PLAYER_BOTTOM_PADDING = 8;

const Town = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [scrollX, setScrollX] = useState(0);
  const scrollViewRef = useRef(null);
  const initialScrollApplied = useRef(false);
  const mapWidth = Math.max(viewport.width, viewport.height * TOWN_IMAGE_ASPECT_RATIO);
  const playerMapX = viewport.height > 0
    ? ((scrollX + viewport.width / 2) * TOWN_IMAGE_WIDTH) / mapWidth
    : 0;
  const enterDestination =
    playerMapX >= 6 * MAP_COORDINATE_SCALE && playerMapX <= 10 * MAP_COORDINATE_SCALE
      ? { route: 'Park', label: 'Go to Park', accessibilityLabel: 'Go to Park' }
      : playerMapX >= 28 * MAP_COORDINATE_SCALE && playerMapX <= 40 * MAP_COORDINATE_SCALE
        ? { route: 'Grocery', label: 'Enter', accessibilityLabel: 'Enter grocery store' }
        : playerMapX >= 61 * MAP_COORDINATE_SCALE && playerMapX <= 67 * MAP_COORDINATE_SCALE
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
        <View
          pointerEvents="none"
          style={[styles.coordinates, { top: insets.top + 10 }]}
        >
          <Text style={styles.coordinatesText}>
            Map X: {playerMapX.toFixed(1)}
            {'  '}
            Map Y: {(
              ((viewport.height - insets.bottom - PLAYER_BOTTOM_PADDING) * TOWN_IMAGE_HEIGHT) /
              viewport.height
            ).toFixed(1)}
          </Text>
        </View>
      )}

      <PlayerCharacter height={280} />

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

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Choose where to go"
        onPress={() => navigation.navigate('Locations')}
        style={({ pressed }) => [
          styles.mapButton,
          { top: insets.top + 10 },
          pressed && styles.mapButtonPressed,
        ]}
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
  coordinates: {
    position: 'absolute',
    right: 16,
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
