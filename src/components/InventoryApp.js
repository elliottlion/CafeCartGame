//The Inventory app on the phone.
//Shows how much cash the player has and everything they've bought at the grocery store.
//The cash and items live in GameStateContext, so the shop and this app always agree.

import { useContext } from 'react';
import { Text, View, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import GameStateContext from '../contexts/GameStateContext';
import { storeItemsList, unitNameFor } from './Items';

const InventoryApp = (props) => {
    const { money, inventory } = useContext(GameStateContext);

    //Object.entries turns it into a list of [name, count] pairs we can draw one by one,
    //and filter drops anything we have 0 of.
    const ownedItems = Object.entries(inventory).filter(([, count]) => count > 0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Inventory</Text>
            {/* toFixed(2) always shows two decimal places, like $50.00 */}
            <Text style={styles.cash}>Cash: ${money.toFixed(2)}</Text>

            <ScrollView style={styles.list}>
                {ownedItems.length === 0 ? (
                    <Text style={styles.empty}>Nothing here yet. Buy something at the grocery store!</Text>
                ) : (
                    ownedItems.map(([itemName, count]) => {
                        //Find the store item with this name so we can show its picture
                        const storeItem = storeItemsList.find((item) => item.itemName === itemName);
                        return (
                            <View key={itemName} style={styles.itemRow}>
                                {storeItem?.inventoryImage ? (
                                    <Image source={storeItem.inventoryImage} style={styles.itemImage} resizeMode="contain"/>
                                ) : null}
                                {/* "bun x6" reads better than "6pack of buns x6" */}
                                <Text style={styles.itemName}>{unitNameFor(itemName)}</Text>
                                <Text style={styles.itemCount}>x{count}</Text>
                            </View>
                        );
                    })
                )}
            </ScrollView>

            {/* The round home button takes you back to the phone's app list */}
            <Pressable accessibilityRole="button" accessibilityLabel="Back to phone home" onPress={() => props.onClose()} style={styles.homeButtonWrap}>
                <Image style={styles.homeButton} source={require("../../assets/Apps/home-screen-button.png")}/>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    cash: {
        fontSize: 22,
        marginVertical: 8,
    },
    list: {
        flex: 1,
        width: '100%',
    },
    empty: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#D28A8C',
        borderRadius: 8,
        backgroundColor: '#FFF8F4',
    },
    itemImage: {
        width: 40,
        height: 40,
        marginRight: 10,
    },
    itemName: {
        flex: 1, //takes up the leftover space so the count lines up on the right
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemCount: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    homeButtonWrap: {
        marginTop: 8,
    },
    homeButton: {
        width: 75,
        height: 75,
    },
});

export default InventoryApp;
