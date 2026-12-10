//a modal that exists inside the phone modal, 
//will need objects with an id that is accessed from the list of learnable recepies
//they will have large text components containing the learning
//a pressable at the bottom that on press closes the learning text display and "unlocks" a recipe

import {Text, View, StyleSheet, Image, ScrollView} from 'react-native';
import PhoneHomeButton from './phonehomebutton';

const LearnStuff = (props) => {
    const hambugerText = "To cook a burger you must first shpae ground beef into slightly wide patties. Afterawrds you sear them on medium-high heat for about 3-5 minutes per side, and then let them rest. Afterwards add seasoning then prep your buns. Place the patties on the bun and add assortments and toppings such as tomatoes, lettuce, cheese, etc. Then finish it off by adding the other bun on top."
    const teaText = "To make tea, measure about 1 tea bag or 1 teaspoon (2 g) of loose leaf tea per 8 oz cup of fresh, cold water, heat the water to the right temperature for your tea type, and steep for 1 to 7 minutes before removing the leaves";
    const coffeeText = "To make coffee start with fresh beans, use filtered water heated to 195 to 205°F (just off a boil), and aim for a 1:15 to 1:17 coffee-to-water ratio (roughly 1 to 2 tablespoons of coffee per 6 ounces of water)";
    //Will display just a hamburger for now, can later change into flat list if we get around to adding more items
    return (
        <>
            <View style={styles.View}>
                <Image source={require("../../assets/burger.png")} style={styles.image}/>
                <ScrollView>
                    <Text>
                        {hambugerText}
                    </Text>
                </ScrollView>
            </View>
            <View style={styles.View}>
                <Image source={require("../../assets/tea.jpg")} style={styles.image}/>
                <ScrollView>
                    <Text>
                        {teaText}
                    </Text>
                </ScrollView>
            </View>
            <View style={styles.View}>
                <Image source={require("../../assets/coffee.jpg")} style={styles.image}/>
                <ScrollView>
                    <Text>
                        {coffeeText}
                    </Text>
                </ScrollView>
            </View>
            
            <PhoneHomeButton onPress={props.onClose}/>
        </>

);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3dda9',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
  },
  text: {
    padding: 20,
    fontSize: 24,
  },
  image: {
    width: 100,
    height: 50,
    resizeMode: 'contain'
  },
  View: {
    borderWidth: 3,
    borderRadius: 5,
    padding: 10,
    flexDirection: 'row',
    width: 325,
    height: 200,
    
  }
  

  
});

export default LearnStuff;