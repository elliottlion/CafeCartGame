import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PlayerCharacter from '../components/PlayerCharacter';

export default function Grocery({ navigation }) {
  const insets = useSafeAreaInsets();
  const [shopVisible, setShopVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Image
        source={require('../img/grocery.png')}
        style={styles.background}
        resizeMode="cover"
        pointerEvents="none"
      />

      <PlayerCharacter bottomOffset={60} />

      <View style={[styles.shopRow, { top: insets.top + 10 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open shop"
          onPress={() => setShopVisible(true)}
          style={({ pressed }) => [styles.shopButton, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Shop</Text>
        </Pressable>
      </View>

      <View style={[styles.exitRow, { bottom: insets.bottom + 20 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Exit to Town"
          onPress={() => navigation.navigate('Town')}
          style={({ pressed }) => [styles.exitButton, pressed && styles.buttonPressed]}
        >
          <Image
            source={require('../img/exit.png')}
            style={styles.exitButtonImage}
            resizeMode="contain"
          />
        </Pressable>
      </View>

      <Modal
        visible={shopVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setShopVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.shopModal}>
            <Text style={styles.modalTitle}>Shop</Text>
            <Text style={styles.modalMessage}>Shop items will appear here.</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setShopVisible(false)}
              style={({ pressed }) => [styles.closeButton, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  shopRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  exitRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  shopButton: {
    minWidth: 120,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 4,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  exitButton: {
    width: 100,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exitButtonImage: {
    width: 80,
    height: 32,
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 22,
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  shopModal: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    padding: 24,
    borderWidth: 4,
    borderColor: '#D28A8C',
    backgroundColor: '#FDBA90',
  },
  modalTitle: {
    marginBottom: 12,
    fontSize: 28,
    fontWeight: 'bold',
  },
  modalMessage: {
    marginBottom: 20,
    fontSize: 18,
  },
  closeButton: {
    minWidth: 110,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 3,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
});
