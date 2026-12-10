//The Cook app on the phone.
//Lists everything you can make (from src/data/recipes.js), shows which ingredients you have,
//and lets you cook it. Cooking uses up the ingredients from your inventory and pays you cash.

import { useContext } from 'react';
import { Alert, Text, View, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import { recipes } from '../data/recipes';
import { saveGame } from '../storage/saveGame';

const CookApp = (props) => {
    const { money, changeMoney, inventory, changeInventory, data3, characterId } = useContext(CharacterCreateContext);

    //How many of an item we own. Items we've never bought aren't in the inventory at all, so use 0.
    const howManyWeHave = (itemName) => inventory[itemName] || 0;

    //We can cook a recipe only if we have enough of EVERY ingredient.
    //.every() gives true only when the check is true for all items in the list.
    const canCook = (recipe) =>
        recipe.ingredients.every((ingredient) => howManyWeHave(ingredient.itemName) >= ingredient.amount);

    const cook = async (recipe) => {
        if (!canCook(recipe)) return; //the button is greyed out, but just in case

        //Copy the inventory, then take away each ingredient
        const newInventory = { ...inventory };
        for (const ingredient of recipe.ingredients) {
            newInventory[ingredient.itemName] = howManyWeHave(ingredient.itemName) - ingredient.amount;
        }
        const newMoney = money + recipe.sellPrice;

        changeInventory(newInventory);
        changeMoney(newMoney);

        //Save right away so the cooking is still counted after Load Game
        await saveGame({ characterName: data3, characterId, money: newMoney, inventory: newInventory });

        //The popup title says "Burger cooked!" or "Tea brewed!", depending on the recipe's action word.
        const doneWord = recipe.action === 'Brew' ? 'brewed' : 'cooked';
        Alert.alert(`${recipe.name} ${doneWord}!`, `You earned $${recipe.sellPrice.toFixed(2)}. You now have $${newMoney.toFixed(2)}.`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Cook</Text>
            <Text style={styles.cash}>Cash: ${money.toFixed(2)}</Text>

            <ScrollView style={styles.list}>
                {recipes.map((recipe) => {
                    const ready = canCook(recipe);
                    return (
                        <View key={recipe.id} style={styles.recipeCard}>
                            <View style={styles.recipeHeader}>
                                <Image source={recipe.image} style={styles.recipeImage} resizeMode="contain"/>
                                <View style={styles.recipeTitleBox}>
                                    <Text style={styles.recipeName}>{recipe.name}</Text>
                                    <Text style={styles.recipePrice}>Pays ${recipe.sellPrice.toFixed(2)}</Text>
                                </View>
                            </View>

                            <Text style={styles.needsLabel}>Needs:</Text>
                            {/* One line per ingredient: "pack of beef  1/1". Green if we have enough, red if not. */}
                            {recipe.ingredients.map((ingredient) => {
                                const have = howManyWeHave(ingredient.itemName);
                                const enough = have >= ingredient.amount;
                                return (
                                    <View key={ingredient.itemName} style={styles.ingredientRow}>
                                        <Text style={styles.ingredientName}>{ingredient.itemName}</Text>
                                        <Text style={[styles.ingredientCount, enough ? styles.haveEnough : styles.missing]}>
                                            {have}/{ingredient.amount}
                                        </Text>
                                    </View>
                                );
                            })}

                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`${recipe.action} ${recipe.name}`}
                                disabled={!ready}
                                onPress={() => cook(recipe)}
                                style={({ pressed }) => [styles.cookButton, !ready && styles.cookButtonDisabled, pressed && styles.pressed]}
                            >
                                <Text style={styles.cookButtonText}>{ready ? recipe.action : 'Missing ingredients'}</Text>
                            </Pressable>
                        </View>
                    );
                })}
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
    recipeCard: {
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#D28A8C',
        borderRadius: 8,
        backgroundColor: '#FFF8F4',
    },
    recipeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    recipeImage: {
        width: 60,
        height: 60,
        marginRight: 12,
    },
    recipeTitleBox: {
        flex: 1,
    },
    recipeName: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    recipePrice: {
        fontSize: 16,
    },
    needsLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    ingredientRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 2,
    },
    ingredientName: {
        fontSize: 16,
    },
    ingredientCount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    haveEnough: {
        color: '#2E7D32', //green
    },
    missing: {
        color: '#C62828', //red
    },
    cookButton: {
        alignItems: 'center',
        marginTop: 10,
        paddingVertical: 10,
        borderWidth: 2,
        borderColor: '#D28A8C',
        borderRadius: 8,
        backgroundColor: '#EEBEC6',
    },
    cookButtonDisabled: {
        opacity: 0.45,
    },
    pressed: {
        opacity: 0.6,
    },
    cookButtonText: {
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

export default CookApp;
