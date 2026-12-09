//a modal that exists inside the phone modal, 
//will need objects with an id that is accessed from the list of learnable recepies
//they will have large text components containing the learning
//a pressable at the bottom that on press closes the learning text display and "unlocks" a recipe

import {Text, View, StyleSheet, FlatList, Pressable, Image, ScrollView} from 'react-native';
import Slider from '@react-native-community/slider';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import { useContext } from 'react';

const LearnStuff = (props) => {
    const hambugerText = "To cook a burger you must first shpae ground beef into slightly wide patties. Afterawrds you sear them on medium-high heat for about 3-5 minutes per side, and then let them rest. Afterwards add seasoning then prep your buns. Place the patties on the bun and add assortments and toppings such as tomatoes, lettuce, cheese, etc. Then finish it off by adding the other bun on top."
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
                
                <Pressable onPress={() => props.onClose()}>
                    <Image style={styles.homeScreenButton} source={require("../../assets/Apps/home-screen-button.png")}/>
                </Pressable>
            </View>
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
  homeScreenButton:{
    width: 75,
    height: 75,
    position: 'absolute',
    top: 370,
    left: -30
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