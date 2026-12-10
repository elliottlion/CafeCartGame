import { Image, Pressable, StyleSheet } from 'react-native';

export default function PhoneHomeButton({ onPress, style }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Return to phone app list"
      onPress={onPress}
      style={[style, styles.button]}
    >
      <Image
        source={require('../../assets/Apps/home-screen-button.png')}
        style={styles.image}
        resizeMode="contain"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    width: 75,
    height: 75,
    transform: [{ translateX: -37.5 }],
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
