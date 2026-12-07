import { Image, Pressable, StyleSheet, View } from 'react-native';

export default function House({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../img/home.png')}
        style={styles.background}
        resizeMode="cover"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Exit to home screen"
        onPress={() => navigation.navigate('Town')}
        style={styles.exitButton}>
        <Image
          source={require('../img/exit.png')}
          style={styles.exitButtonImage}
          resizeMode="contain"
        />
      </Pressable>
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
    exitButton: {
    position: 'absolute',
      right: 150,
      bottom: 20,
      width: 100,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1,
    },
    exitButtonImage: {
      width: 80,
      height: 32,
    },
});
