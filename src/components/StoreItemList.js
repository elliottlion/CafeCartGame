import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { storeItems } from './Items';

export default function StoreItemList() {
  const [quantities, setQuantities] = useState({});
  const items = Object.values(storeItems);

  const changeQuantity = (itemName, change) => {
    setQuantities((current) => ({
      ...current,
      [itemName]: Math.max(0, (current[itemName] || 0) + change),
    }));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.itemName}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const quantity = quantities[item.itemName] || 0;

          return (
            <View style={styles.itemRow}>
              <Image source={item.inventoryImage} style={styles.itemImage} resizeMode="contain" />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.itemName}</Text>
                <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
              </View>
              <View style={styles.quantityControls}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remove one ${item.itemName}`}
                  disabled={quantity === 0}
                  onPress={() => changeQuantity(item.itemName, -1)}
                  style={({ pressed }) => [
                    styles.quantityButton,
                    quantity === 0 && styles.disabledButton,
                    pressed && styles.pressedButton,
                  ]}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </Pressable>
                <Text style={styles.quantity}>{quantity}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Add one ${item.itemName}`}
                  onPress={() => changeQuantity(item.itemName, 1)}
                  style={({ pressed }) => [
                    styles.quantityButton,
                    pressed && styles.pressedButton,
                  ]}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
          );
        }}
      />
      <Pressable
        accessibilityRole="button"
        onPress={() => {}}
        style={({ pressed }) => [styles.checkoutButton, pressed && styles.pressedButton]}
      >
        <Text style={styles.checkoutText}>Checkout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  listContent: {
    paddingBottom: 8,
  },
  itemRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#D28A8C',
    borderRadius: 8,
    backgroundColor: '#FFF8F4',
  },
  itemImage: {
    width: 52,
    height: 52,
    marginRight: 10,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  itemPrice: {
    marginTop: 4,
    fontSize: 14,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D28A8C',
    borderRadius: 6,
    backgroundColor: '#EEBEC6',
  },
  disabledButton: {
    opacity: 0.45,
  },
  pressedButton: {
    opacity: 0.6,
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  quantity: {
    minWidth: 32,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkoutButton: {
    alignItems: 'center',
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#D28A8C',
    borderRadius: 8,
    backgroundColor: '#EEBEC6',
  },
  checkoutText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});