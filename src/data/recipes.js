//Everything the player can make in the phone's Cook app.
//
//Each recipe has:
//  id          - a short unique name for the code
//  name        - what the player sees
//  image       - the picture shown in the Cook app
//  action      - the word on the button: "Cook" for food, "Brew" for drinks
//  sellPrice   - how many dollars you get paid for making it
//  ingredients - what it uses up from the inventory, and how many of each
//
//The ingredient names come straight from storeItems (Items.js), so they always match
//what the grocery store puts in your inventory. To add a new recipe, copy one and edit it.

import { storeItems } from '../components/Items';

export const recipes = [
    {
        id: 'burger',
        name: 'Burger',
        action: 'Cook',
        image: require('../../assets/burger.png'),
        sellPrice: 7,
        ingredients: [
            { itemName: storeItems.packOfBeef.itemName, amount: 1 },
            { itemName: storeItems.packofBuns.itemName, amount: 1 },
            { itemName: storeItems.ketchupBottle.itemName, amount: 1 },
        ],
    },
    {
        id: 'tea',
        name: 'Tea',
        action: 'Brew',
        image: storeItems.greenTeaPack.inventoryImage,
        sellPrice: 2,
        ingredients: [
            { itemName: storeItems.greenTeaPack.itemName, amount: 1 },
        ],
    },
    {
        id: 'coffee',
        name: 'Coffee',
        action: 'Brew',
        image: storeItems.bagofCoffee.inventoryImage,
        sellPrice: 5,
        ingredients: [
            { itemName: storeItems.bagofCoffee.itemName, amount: 1 },
        ],
    },
];
