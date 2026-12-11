//The Cart screen: where you actually run your food cart.
//
//How it works:
//  1. Customers (the characters from the character menu) stand in line in front of the cart.
//     The one at the front shows a speech bubble with a picture of what they want.
//  2. Your inventory sits under the grill. Drag things out of it with your finger:
//       - raw things (beef, tea, coffee) go on the GRILL. They cook for a few seconds and
//         change colour when they're done. Then drag them from the grill to the COUNTER.
//       - everything else (buns, ketchup) goes straight onto the COUNTER.
//  3. When the counter has everything the order needs, it turns into the finished food
//     and a Serve button appears. Serving pays you and the next customer steps up.
//  4. Keep going until you press Exit.
//
//What each recipe needs, what it pays, and its pictures all come from src/data/recipes.js.

import { useContext, useEffect, useRef, useState } from 'react';
import { Animated, Image, LayoutAnimation, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TopBar from '../components/TopBar';
import DragTile from '../components/DragTile';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import GameStateContext from '../contexts/GameStateContext';
import { characterOptions } from '../data/characters';
import { recipes } from '../data/recipes';
//unitNameFor turns "6pack of buns" into "bun" for messages, since each one in the inventory is a single bun
import { storeItemsList, unitNameFor } from '../components/Items';

//How long something takes to cook or brew on the grill, in milliseconds (1000 = 1 second)
const COOK_TIME_MS = 4000;
//How many customers are waiting in line at once
const LINE_LENGTH = 3;
//How tall the customer at the front is drawn (the ones behind are a little smaller, so they look further away)
const CUSTOMER_HEIGHT = 190;
//The character pictures are 512 x 768 and have empty space above the head (see PlayerCharacter.js)
const CHARACTER_ASPECT_RATIO = 512 / 768;
const EMPTY_SPACE_ABOVE_HEAD = 0.19;
//Size of the picture that follows your finger while you drag
const DRAG_SIZE = 64;

//The grocery store picture for an inventory item, found by its name
const storeImageFor = (itemName) => storeItemsList.find((item) => item.itemName === itemName)?.inventoryImage;

//Can we make this recipe with what's in the inventory right now?
const canMake = (recipe, inventory) =>
  recipe.ingredients.every((ingredient) => (inventory[ingredient.itemName] || 0) >= ingredient.amount);

//Choose what the next customer orders. Only things you have the ingredients for,
//so a customer never asks for something you can't make. null = you can't make anything.
function pickOrder(inventory) {
  const possible = recipes.filter((recipe) => canMake(recipe, inventory));
  if (possible.length === 0) return null;
  return possible[Math.floor(Math.random() * possible.length)];
}

//Is the finger (x, y) inside this box? Boxes come from measureInWindow: {x, y, width, height}.
const isInside = (box, x, y) =>
  box != null && x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;

const Cart = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  //characterId = who YOU are, so that character doesn't also show up as a customer
  const { characterId } = useContext(CharacterCreateContext);
  const { money, changeMoney, inventory, changeInventory } = useContext(GameStateContext);

  //---------- The line of customers ----------
  //Every customer gets a unique key number so React can tell them apart (two Hieus can be in line)
  const nextCustomerKey = useRef(0);
  const makeCustomer = (avoidId) => {
    //Anyone except you, and not the same person as the one right in front of them
    let choices = characterOptions.filter((c) => c.id !== characterId && c.id !== avoidId);
    if (choices.length === 0) choices = characterOptions.filter((c) => c.id !== characterId);
    const character = choices[Math.floor(Math.random() * choices.length)];
    return { ...character, key: nextCustomerKey.current++ };
  };
  const [line, setLine] = useState(() => {
    const startingLine = [];
    for (let i = 0; i < LINE_LENGTH; i++) {
      startingLine.push(makeCustomer(startingLine[i - 1]?.id));
    }
    return startingLine;
  });
  //What the customer at the front of the line wants (a recipe from recipes.js)
  const [order, setOrder] = useState(() => pickOrder(inventory));

  //---------- The grill and the counter ----------
  //What's on the grill: null when empty, or { itemName, onGrill: {raw, done}, done: true/false }
  const [grillItem, setGrillItem] = useState(null);
  //Names of everything on the counter so far, e.g. ["pack of beef", "6pack of buns"]
  const [counterItems, setCounterItems] = useState([]);
  //A short line of text telling the player what just happened
  //(order is already worked out on the line above, so we can use it to pick the first message)
  const [message, setMessage] = useState(() =>
    order
      ? 'Drag food from your inventory onto the grill or counter.'
      : "You don't have the ingredients for anything on the menu. Buy more at the Grocery Store!"
  );

  //Timer + progress bar for the grill. cookProgress goes from 0 to 1 while it cooks.
  const cookTimer = useRef(null);
  const cookProgress = useRef(new Animated.Value(0)).current;
  //If the player leaves while something is cooking, stop the timer
  useEffect(() => () => clearTimeout(cookTimer.current), []);

  //---------- Dragging ----------
  //What's being dragged right now (so we can draw it under the finger), or null
  const [dragging, setDragging] = useState(null);
  //Where the dragged picture is. Animated.ValueXY can move it without redrawing the whole screen.
  const dragPosition = useRef(new Animated.ValueXY()).current;
  //Refs to the grill and counter so we can measure where they are on the screen
  const rootRef = useRef(null);
  const grillRef = useRef(null);
  const counterRef = useRef(null);
  const boxes = useRef({ root: { x: 0, y: 0 }, grill: null, counter: null });

  const measureDropZones = () => {
    rootRef.current?.measureInWindow((x, y, width, height) => { boxes.current.root = { x, y, width, height }; });
    grillRef.current?.measureInWindow((x, y, width, height) => { boxes.current.grill = { x, y, width, height }; });
    counterRef.current?.measureInWindow((x, y, width, height) => { boxes.current.counter = { x, y, width, height }; });
  };

  //Put the dragged picture's middle right under the finger
  const moveDragPicture = (x, y) => {
    dragPosition.setValue({
      x: x - boxes.current.root.x - DRAG_SIZE / 2,
      y: y - boxes.current.root.y - DRAG_SIZE / 2,
    });
  };

  const startDrag = (from, itemName, image) => (x, y) => {
    measureDropZones();
    moveDragPicture(x, y);
    setDragging({ from, itemName, image });
  };

  //The finger let go. Work out if it was over the grill or the counter.
  const endDrag = (from, itemName) => (x, y) => {
    setDragging(null);
    if (x == null) return; //drag was cancelled
    if (isInside(boxes.current.grill, x, y)) {
      if (from === 'inventory') putOnGrill(itemName);
    } else if (isInside(boxes.current.counter, x, y)) {
      if (from === 'inventory') putOnCounter(itemName);
      if (from === 'grill') moveGrillToCounter();
    }
    //Dropped anywhere else? Nothing happens, it just goes back.
  };

  //---------- The rules ----------
  const customer = line[0];
  //The order's entry for this item (how many, does it go on the grill), or undefined if not in the order
  const ingredientFor = (itemName) => order?.ingredients.find((ingredient) => ingredient.itemName === itemName);
  //How many of this item are already on the counter or grill
  const alreadyPlaced = (itemName) =>
    counterItems.filter((name) => name === itemName).length + (grillItem?.itemName === itemName ? 1 : 0);
  //Take one of an item out of the inventory
  const useUpOne = (itemName) => changeInventory({ ...inventory, [itemName]: (inventory[itemName] || 0) - 1 });

  //Checks shared by the grill and the counter. Returns the ingredient, or null (and sets a message) if it can't go there.
  const checkIngredient = (itemName) => {
    if (!order) {
      setMessage("You can't make anything right now. Buy more at the Grocery Store!");
      return null;
    }
    const ingredient = ingredientFor(itemName);
    if (!ingredient) {
      setMessage(`${customer.name} didn't order anything with ${unitNameFor(itemName)}.`);
      return null;
    }
    if (alreadyPlaced(itemName) >= ingredient.amount) {
      setMessage(`You already have enough ${unitNameFor(itemName)}.`);
      return null;
    }
    return ingredient;
  };

  const putOnGrill = (itemName) => {
    if (grillItem) {
      setMessage('The grill is busy. Move what\'s on it to the counter first.');
      return;
    }
    const ingredient = checkIngredient(itemName);
    if (!ingredient) return;
    if (!ingredient.onGrill) {
      setMessage(`The ${unitNameFor(itemName)} goes on the counter, not the grill.`);
      return;
    }

    useUpOne(itemName);
    setGrillItem({ itemName, onGrill: ingredient.onGrill, done: false });
    setMessage(order.action === 'Brew' ? 'Brewing...' : 'Cooking...');

    //Fill the progress bar, and flip it to "done" when the time is up
    cookProgress.setValue(0);
    Animated.timing(cookProgress, { toValue: 1, duration: COOK_TIME_MS, useNativeDriver: false }).start();
    clearTimeout(cookTimer.current);
    cookTimer.current = setTimeout(() => {
      //(current) => ... uses the newest grill state, not the one from when the timer started
      setGrillItem((current) => (current ? { ...current, done: true } : current));
      setMessage('Done! Drag it from the grill onto the counter.');
    }, COOK_TIME_MS);
  };

  const putOnCounter = (itemName) => {
    const ingredient = checkIngredient(itemName);
    if (!ingredient) return;
    if (ingredient.onGrill) {
      setMessage(`The ${unitNameFor(itemName)} has to go on the grill first.`);
      return;
    }
    useUpOne(itemName);
    setCounterItems([...counterItems, itemName]);
    setMessage(`Added ${unitNameFor(itemName)}.`);
  };

  const moveGrillToCounter = () => {
    if (!grillItem?.done) return;
    setCounterItems([...counterItems, grillItem.itemName]);
    setGrillItem(null);
    setMessage(`Added it to the ${order.name.toLowerCase()}.`);
  };

  //Does the counter have everything the order needs?
  const orderComplete =
    order != null &&
    order.ingredients.every(
      (ingredient) => counterItems.filter((name) => name === ingredient.itemName).length >= ingredient.amount
    );

  const serve = () => {
    if (!orderComplete) return;
    changeMoney(money + order.sellPrice);
    setCounterItems([]);

    //LayoutAnimation makes the line slide forward smoothly instead of jumping
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newLine = [...line.slice(1), makeCustomer(line[line.length - 1].id)];
    setLine(newLine);

    //The new person at the front decides what they want, based on what you have left
    const nextOrder = pickOrder(inventory);
    setOrder(nextOrder);
    setMessage(
      nextOrder
        ? `${customer.name} paid you $${order.sellPrice.toFixed(2)}! Next: ${newLine[0].name}.`
        : `${customer.name} paid you $${order.sellPrice.toFixed(2)}! You're out of ingredients, so buy more at the Grocery Store.`
    );
  };

  //---------- What the counter shows ----------
  //One spot for every ingredient the order needs. Spots that are filled are bright, empty ones are faded,
  //so the player can see what's still missing.
  const counterSpots = [];
  if (order) {
    order.ingredients.forEach((ingredient) => {
      const placed = counterItems.filter((name) => name === ingredient.itemName).length;
      for (let i = 0; i < ingredient.amount; i++) {
        counterSpots.push({
          key: `${ingredient.itemName}-${i}`,
          //Things that were cooked show their cooked picture (a brown patty, not a pack of beef)
          image: ingredient.onGrill ? ingredient.onGrill.done : storeImageFor(ingredient.itemName),
          filled: i < placed,
        });
      }
    });
  }

  //Everything in the inventory that we have at least 1 of
  const ownedItems = Object.entries(inventory).filter(([, count]) => count > 0);

  return (
    <View ref={rootRef} style={styles.container} onLayout={measureDropZones}>
      <TopBar />

      {/* ---------- Customers waiting in line, in front of the park ---------- */}
      <View style={[styles.lineArea, { marginTop: insets.top + 40 }]}>
        <Image source={require('../img/park.png')} style={styles.lineBackground} resizeMode="cover" />

        <View style={styles.line}>
          {line.map((person, index) => {
            //Each person further back is drawn a bit smaller
            const height = CUSTOMER_HEIGHT * (1 - index * 0.12);
            const isFront = index === 0;
            return (
              <View key={person.key} style={styles.customer}>
                {isFront && (
                  <>
                    {/* The speech bubble with a picture of what they want */}
                    <View style={styles.bubble}>
                      {order ? (
                        <Image source={order.image} style={styles.bubbleImage} resizeMode="contain" />
                      ) : (
                        <Text style={styles.bubbleText}>?</Text>
                      )}
                    </View>
                    <View style={styles.bubbleTail} />
                  </>
                )}
                <Text style={[styles.customerName, { marginBottom: -height * EMPTY_SPACE_ABOVE_HEAD }]}>
                  {person.name}
                </Text>
                <Image
                  source={person.source}
                  style={{ height, aspectRatio: CHARACTER_ASPECT_RATIO }}
                  resizeMode="contain"
                />
              </View>
            );
          })}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Exit the cart"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.exitButton, pressed && styles.pressed]}
        >
          <Text style={styles.exitButtonText}>Exit</Text>
        </Pressable>
      </View>

      {/* ---------- The grill (left) and the counter (right) ---------- */}
      <View style={styles.cartRow}>
        <View ref={grillRef} style={styles.station}>
          <Image source={require('../../assets/cart/grill.png')} style={styles.stationImage} resizeMode="stretch" />
          {/* The food sits on the grate, which is the top half of the grill picture */}
          <View style={styles.onGrill}>
            {grillItem ? (
              <DragTile
                disabled={!grillItem.done}
                onDragStart={startDrag('grill', grillItem.itemName, grillItem.onGrill.done)}
                onDragMove={moveDragPicture}
                onDragEnd={endDrag('grill', grillItem.itemName)}
                style={dragging?.from === 'grill' && styles.beingDragged}
              >
                {/* raw picture while cooking, done picture (different colour) once it's ready */}
                <Image
                  source={grillItem.done ? grillItem.onGrill.done : grillItem.onGrill.raw}
                  style={styles.grillFood}
                  resizeMode="contain"
                />
              </DragTile>
            ) : (
              <Text style={styles.stationLabel}>Grill</Text>
            )}
          </View>
          {/* Progress bar under the food while it cooks */}
          {grillItem && !grillItem.done && (
            <View style={styles.progressTrack}>
              <Animated.View
                style={[
                  styles.progressFill,
                  { width: cookProgress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) },
                ]}
              />
            </View>
          )}
        </View>

        <View ref={counterRef} style={styles.station}>
          <Image source={require('../../assets/cart/counter.png')} style={styles.stationImage} resizeMode="stretch" />
          {/* The cutting board is the top half of the counter picture */}
          <View style={styles.onCounter}>
            {orderComplete ? (
              //Everything is there: show the finished food
              <Image source={order.image} style={styles.finishedFood} resizeMode="contain" />
            ) : counterSpots.length > 0 ? (
              counterSpots.map((spot) => (
                <Image
                  key={spot.key}
                  source={spot.image}
                  style={[styles.counterSpot, !spot.filled && styles.emptySpot]}
                  resizeMode="contain"
                />
              ))
            ) : (
              <Text style={styles.stationLabel}>Counter</Text>
            )}
          </View>
        </View>
      </View>

      {/* ---------- Serve button, or a hint about what just happened ---------- */}
      <View style={styles.actionRow}>
        {orderComplete ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Serve the ${order.name}`}
            onPress={serve}
            style={({ pressed }) => [styles.serveButton, pressed && styles.pressed]}
          >
            <Text style={styles.serveButtonText}>
              Serve {order.name} (+${order.sellPrice.toFixed(2)})
            </Text>
          </Pressable>
        ) : (
          <Text style={styles.message}>{message}</Text>
        )}
      </View>

      {/* ---------- Inventory, under the grill. Drag these onto the grill or counter. ---------- */}
      <View style={styles.inventory}>
        <Text style={styles.inventoryTitle}>Inventory</Text>
        {ownedItems.length === 0 ? (
          <Text style={styles.message}>Empty. Buy food at the Grocery Store.</Text>
        ) : (
          <View style={styles.inventoryGrid}>
            {ownedItems.map(([itemName, count]) => {
              const image = storeImageFor(itemName);
              const isBeingDragged = dragging?.from === 'inventory' && dragging.itemName === itemName;
              return (
                <DragTile
                  key={itemName}
                  onDragStart={startDrag('inventory', itemName, image)}
                  onDragMove={moveDragPicture}
                  onDragEnd={endDrag('inventory', itemName)}
                  style={[styles.inventoryTile, isBeingDragged && styles.beingDragged]}
                >
                  <Image source={image} style={styles.inventoryImage} resizeMode="contain" />
                  <Text style={styles.inventoryCount}>x{count}</Text>
                </DragTile>
              );
            })}
          </View>
        )}
      </View>

      {/* The picture that follows your finger. Drawn last so it's on top of everything. */}
      {dragging && (
        <Animated.Image
          pointerEvents="none"
          source={dragging.image}
          resizeMode="contain"
          style={[styles.dragPicture, { transform: dragPosition.getTranslateTransform() }]}
        />
      )}
    </View>
  );
};

const PINK = '#EEBEC6';
const PINK_BORDER = '#D28A8C';
const OUTLINE = '#3B2420';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#efba73',
  },
  //Customers
  lineArea: {
    height: 290,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  lineBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  line: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingLeft: 12,
    gap: 4,
  },
  customer: {
    alignItems: 'center',
  },
  customerName: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowRadius: 3,
    zIndex: 1,
  },
  bubble: {
    width: 84,
    height: 70,
    overflow: 'hidden', //crop the empty edges of wide pictures (burger.png is mostly blank on the sides)
    borderRadius: 18,
    borderWidth: 3,
    borderColor: OUTLINE,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  //Wider than the bubble on purpose: burger.png is twice as wide as it is tall with empty sides,
  //so drawing it this wide makes the burger itself big and the empty sides get cropped off.
  bubbleImage: {
    width: 112,
    height: 56,
  },
  bubbleText: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  //A small square turned 45 degrees, tucked under the bubble so it looks like a point
  bubbleTail: {
    width: 14,
    height: 14,
    marginTop: -9,
    marginBottom: 2,
    backgroundColor: 'white',
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: OUTLINE,
    transform: [{ rotate: '45deg' }],
  },
  exitButton: {
    position: 'absolute',
    top: 10,
    right: 12,
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderWidth: 3,
    borderColor: PINK_BORDER,
    backgroundColor: PINK,
  },
  exitButtonText: {
    fontSize: 20,
  },
  //Grill + counter
  cartRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  station: {
    flex: 1,
    aspectRatio: 320 / 220, //same shape as the grill and counter pictures
  },
  stationImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  onGrill: {
    position: 'absolute',
    top: '6%',
    left: 0,
    right: 0,
    height: '48%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grillFood: {
    width: 90,
    height: 56,
  },
  stationLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'black',
    textShadowRadius: 3,
  },
  progressTrack: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    top: '70%',
    height: 10,
    borderWidth: 2,
    borderColor: OUTLINE,
    backgroundColor: 'white',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#E8623E',
  },
  onCounter: {
    position: 'absolute',
    top: '14%',
    left: '10%',
    right: '10%',
    height: '42%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  counterSpot: {
    width: 40,
    height: 40,
  },
  //Faded = this ingredient still needs to be added
  emptySpot: {
    opacity: 0.25,
  },
  finishedFood: {
    width: '100%',
    height: '100%',
  },
  //Serve button / hint text
  actionRow: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  message: {
    fontSize: 15,
    textAlign: 'center',
  },
  serveButton: {
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderWidth: 4,
    borderColor: PINK_BORDER,
    backgroundColor: PINK,
  },
  serveButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
  //Inventory
  inventory: {
    marginHorizontal: 12,
    marginRight: 100, //leave room for the phone button in the bottom-right corner
  },
  inventoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  inventoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  inventoryTile: {
    width: 64,
    alignItems: 'center',
    paddingVertical: 4,
    borderWidth: 2,
    borderColor: PINK_BORDER,
    borderRadius: 8,
    backgroundColor: '#FFF5F2',
  },
  inventoryImage: {
    width: 44,
    height: 44,
  },
  inventoryCount: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  beingDragged: {
    opacity: 0.35,
  },
  dragPicture: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: DRAG_SIZE,
    height: DRAG_SIZE,
    zIndex: 100,
  },
});

export default Cart;
