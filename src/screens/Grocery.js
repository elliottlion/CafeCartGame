import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PlayerCharacter from '../components/PlayerCharacter';
import StoreItemList from '../components/StoreItemList';
import TopBar from '../components/TopBar';

export default function Grocery({ navigation }) {
  const insets = useSafeAreaInsets();
  const [shopVisible, setShopVisible] = useState(false);

  return (
    <View style={styles.container}>
      <TopBar />
      <Image
        source={require('../img/grocery.png')}
        style={styles.background}
        resizeMode="cover"
        pointerEvents="none"
      />

      <PlayerCharacter bottomOffset={60} />

      <View style={[styles.shopRow, { top: insets.top + 80 }]}>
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
          //popTo goes BACK to the Town you came from (instead of stacking a new one on top),
          //and exitFrom tells Town to put you in front of this building
          onPress={() => navigation.popTo('Town', { exitFrom: 'Grocery' })}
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
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Shop</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setShopVisible(false)}
                style={({ pressed }) => [styles.closeButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.buttonText}>Close</Text>
              </Pressable>
            </View>
            <StoreItemList />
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
    height: '85%',
    alignItems: 'center',
    padding: 16,
    borderWidth: 4,
    borderColor: '#D28A8C',
    backgroundColor: '#FDBA90',
  },
  modalHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  closeButton: {
    minWidth: 80,
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
});
