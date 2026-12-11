import { useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PlayerCharacter from '../components/PlayerCharacter';
import TopBar from '../components/TopBar';

const PARK_IMAGE = require('../img/park.png');
const MAP_COORDINATE_SCALE = 8;
const PARK_IMAGE_WIDTH = 96 * MAP_COORDINATE_SCALE;
const PARK_IMAGE_HEIGHT = 32 * MAP_COORDINATE_SCALE;
const PARK_IMAGE_ASPECT_RATIO = PARK_IMAGE_WIDTH / PARK_IMAGE_HEIGHT;
const PARK_START_IMAGE_X = 709;
const PLAYER_BOTTOM_PADDING = 8;

const Park = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [scrollX, setScrollX] = useState(0);
  const scrollViewRef = useRef(null);
  const initialPositionApplied = useRef(false);
  const mapWidth = Math.max(viewport.width, viewport.height * PARK_IMAGE_ASPECT_RATIO);
  const initialScrollX = Math.max(
    0,
    (PARK_START_IMAGE_X * mapWidth) / PARK_IMAGE_WIDTH - viewport.width / 2
  );
  const rightPadding = Math.max(0, initialScrollX + viewport.width - mapWidth);
  const playerImageX = viewport.height > 0
    ? ((scrollX + viewport.width / 2) * PARK_IMAGE_WIDTH) / mapWidth
    : 0;
  const playerMapY = viewport.height > 0
    ? ((viewport.height - insets.bottom - PLAYER_BOTTOM_PADDING) * PARK_IMAGE_HEIGHT) /
      viewport.height
    : 0;

  const handleLayout = ({ nativeEvent: { layout } }) => {
    setViewport((current) => {
      if (current.width === layout.width && current.height === layout.height) {
        return current;
      }
      return { width: layout.width, height: layout.height };
    });
  };

  const handleContentSizeChange = () => {
    if (initialPositionApplied.current || viewport.width === 0) return;

    initialPositionApplied.current = true;
    scrollViewRef.current?.scrollTo({ x: initialScrollX, y: 0, animated: false });
    setScrollX(initialScrollX);
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      <TopBar />
      {viewport.height > 0 && (
        <ScrollView
          ref={scrollViewRef}
          horizontal
          style={styles.mapViewport}
          contentContainerStyle={{ height: viewport.height, paddingRight: rightPadding }}
          showsHorizontalScrollIndicator={false}
          onScroll={(event) => setScrollX(event.nativeEvent.contentOffset.x)}
          scrollEventThrottle={16}
          onContentSizeChange={handleContentSizeChange}
        >
          <Image
            source={PARK_IMAGE}
            style={{ width: mapWidth, height: viewport.height }}
            resizeMode="stretch"
          />
        </ScrollView>
      )}

      {viewport.height > 0 && (
        <View
          pointerEvents="none"
          style={[styles.coordinates, { top: insets.top + 76 }]}
        >
          <Text style={styles.coordinatesText}>
            Map X: {playerImageX.toFixed(1)}
            {'  '}
            Map Y: {playerMapY.toFixed(1)}
          </Text>
        </View>
      )}

      {playerImageX >= 670 && playerImageX <= 711 && (
        <View pointerEvents="box-none" style={styles.actionOverlay}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go to Town"
            onPress={() => navigation.popTo('Town', { exitFrom: 'Park' })}
            style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
          >
            <Text style={styles.actionButtonText}>Go to Town</Text>
          </Pressable>
        </View>
      )}

      {playerImageX >= 125 && playerImageX <= 220 && (
        <View pointerEvents="box-none" style={styles.actionOverlay}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go to Cart"
            onPress={() => navigation.navigate('Cart')}
            style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
          >
            <Text style={styles.actionButtonText}>Go to Cart</Text>
          </Pressable>
        </View>
      )}

      <PlayerCharacter height={280} />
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
  actionOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  actionButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderWidth: 3,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  actionButtonPressed: {
    opacity: 0.6,
  },
  actionButtonText: {
    fontSize: 24,
  },
});

export default Park;
