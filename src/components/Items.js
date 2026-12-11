//this is a big one that we can break up into smaller ones ie. ingredients, prepared items, seeds
//every ingredient
//every seedpack
//we need value, name, description, inventory image, cartimage, quantity
//certain items will need recipes that will rely on other items 
//each item will be an object
//for things like lettuce, tomato, stuff we wont grow, the name will be a uniqueID
//im working out how the quantity system should work
// for right now my thought process is that salt, yeast, flour, butter, sugar should be quantified in grams
//things like buns, eggs, should be quantified individually
//we could maybe have a property of these objects called quantityType 
//set it equal to g for items that need it 
//set it equal to x for individual items 
//then when quantity is displayed this will be used at the end 
//but idk 
class Items {
    //packSize is optional (it's 1 if you leave it off). It's how many go into your inventory
    //when you buy ONE of this at the store, e.g. one 6pack of buns gives you 6 buns.
    constructor (itemName,price,quantity,buyQuantity, itemTo,inventoryImage,cartImage,description, packSize = 1){
        this.itemName = itemName;
        //grocery store price, only for things we buy in grocery store
        this.price = price;
        //will be updated once in inventory
        this.quantity = quantity;
        this.buyQuantity = buyQuantity;
        //converts item we buy to what we will be using
        this.itemTo = itemTo;
        //for when we have images
        this.inventoryImage = inventoryImage;
        this.cartImage = cartImage; 

        this.description = description;

        this.packSize = packSize;
    }
    
    
}
//the store items are stored here, they will have an itemto and a buy quantity that converts them to individual items in our inventory
//the inventory quantity will be based on how many individual pickles or portions of coffee that we have 
//we will think about this as hp where each recipe will deduct hp from our inventory 
// a burger will "damage/deduct" 3 from pickles 1 from bun ect
export const items = {
    //items to make a burger
    bun : new Items("bun", 0, 0, 0, null,null,null, "a soft bun"),
    tomatoSlices : new Items("tomato slices",0,0,0,null,null,null, "a tomato Slice"),
    burgerPatty : new Items("burger patty",0,0,0,null, null, null, "a quarter lb patty"),
    ketchup : new Items("ketchup",0,0,0,null, null, null, "ketchup"),
    pickles : new Items("pickle",0,0,0,null, null, null, "a pickle"),
    lettuce : new Items("lettuce",0,0,0,null,null,null, "a piece of lettuce"),
    greenTeaBag : new Items("green tea bag", 0, 0, 0, null, null, null, "a small sachet of looseleaf greenTea"),
    coffeePortion: new Items("coffee portion",0,0,0,null,null,null, "a portioned out serving of coffee"),
    //other items inserted here
    //copy paste and edit
}
export const storeItems = {
    headOfLettuce : new Items("Head of lettuce",1,0,10,items.lettuce, require("../img/HeadofLettuceSmall.png"), null, "a head of lettuce"),
    jarOfPickles : new Items("jar of pickles",3,0,20,items.pickles, require("../img/PickleJarSmall.png"), null, "a jar of pickles"),
    ketchupBottle : new Items("bottle of ketchup",3,0,20,items.ketchup, require("../img/KetchupBottleSmall.png"), null, "a bottle of ketchup"),
    tomato : new Items("tomato",1,0,8,items.tomatoSlices,require("../img/TomatoSmall.png"),null,"a tomato"),
    //Buns and beef come in packs of 6: buying one puts 6 in your inventory (the last number)
    packOfBeef : new Items("pack of beef",1,0,6,items.burgerPatty,require("../img/packOfMeatSmall.png"),null,"a 1lb pack of beef", 6),
    packofBuns : new Items("6pack of buns", 3, 0, 6, items.bun,require("../img/packOfBunsSmall.png"),null, "a pack of 6 buns", 6),
    greenTeaPack : new Items("pack of green tea", 2, 0, 5, items.greenTeaBag, require("../img/CanofTeaSmall.png"), null, "a pack of looseleaf green tea"),
    bagofCoffee : new Items("Coffee",5,0,20,items.coffeePortion,require("../img/bagOfCoffeeSmall.png"),null,"a bag of ground coffee"),
}
export const storeItemsList = Object.values(storeItems);

//The inventory keeps the store's name for things ("6pack of buns"), but for items that come in
//packs each one in the inventory is a single piece. This gives the name of ONE piece to show
//the player: "6pack of buns" -> "bun", "pack of beef" -> "burger patty". Other items keep their name.
export function unitNameFor(itemName) {
    const storeItem = storeItemsList.find((item) => item.itemName === itemName);
    if (storeItem && storeItem.packSize > 1 && storeItem.itemTo) {
        return storeItem.itemTo.itemName;
    }
    return itemName;
}

export default Items;


