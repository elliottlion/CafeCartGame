//Everything the player can make, both in the phone's Cook app and at the Cart.
//
//Each recipe has:
//  id          - a short unique name for the code
//  name        - what the player sees
//  image       - the picture of the finished food or drink (shown in the Cook app,
//                in the customer's speech bubble, and on the counter when it's done)
//  action      - the word on the button: "Cook" for food, "Brew" for drinks
//  sellPrice   - how many dollars you get paid for making it
//  ingredients - what it uses up from the inventory, and how many of each
//
//An ingredient can also have "onGrill". That means at the Cart it has to go on the grill
//before it can go on the counter, and it has two pictures:
//  raw  - what it looks like when you first put it on the grill
//  done - what it looks like when it's finished (the colour changes)
//Ingredients without onGrill go straight onto the counter.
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
            {
                itemName: storeItems.packOfBeef.itemName,
                amount: 1,
                //The beef becomes a patty on the grill: pink when raw, brown when cooked
                onGrill: {
                    raw: require('../../assets/cart/patty_raw.png'),
                    done: require('../../assets/cart/patty_cooked.png'),
                },
            },
            { itemName: storeItems.packofBuns.itemName, amount: 1 },
            { itemName: storeItems.ketchupBottle.itemName, amount: 1 },
        ],
    },
    {
        id: 'tea',
        name: 'Tea',
        action: 'Brew',
        image: require('../../assets/cart/tea_done.png'),
        sellPrice: 2,
        ingredients: [
            {
                itemName: storeItems.greenTeaPack.itemName,
                amount: 1,
                //A mug of hot water that turns green as the tea brews
                onGrill: {
                    raw: require('../../assets/cart/tea_raw.png'),
                    done: require('../../assets/cart/tea_done.png'),
                },
            },
        ],
    },
    {
        id: 'coffee',
        name: 'Coffee',
        action: 'Brew',
        image: require('../../assets/cart/coffee_done.png'),
        sellPrice: 5,
        ingredients: [
            {
                itemName: storeItems.bagofCoffee.itemName,
                amount: 1,
                //A mug of hot water that turns brown as the coffee brews
                onGrill: {
                    raw: require('../../assets/cart/coffee_raw.png'),
                    done: require('../../assets/cart/coffee_done.png'),
                },
            },
        ],
    },
];
