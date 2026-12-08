//settings
//controls sound 
//allows for a new game
//maybe some cool stats
//link to websites and socials if we get there

import {Text, View, StyleSheet, FlatList, Pressable, Image} from 'react-native';
import Slider from '@react-native-community/slider';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import { useContext } from 'react';

//Add navigation into the button so that it may navigate back to home screen on press
const SettingsModal = (props) => {
  
    //data4 is the volume (0 to 1). The shared data calls its setter changeVolume, not setVolume.
    const {data4, changeVolume} = useContext(CharacterCreateContext);

    return (
        <>
            <Text>Volume:</Text>
            <Slider style={{width: '100%', height: 40}} minimumValue={0} maximumValue={1} value={data4} onValueChange={changeVolume}/>
            <Pressable style={styles.button} onPress={() => {
                //Put the phone away first, otherwise it stays open on top of the title screen
                props.closePhone();
                //The phone lives outside the screens, so its navigation can't "replace".
                //reset wipes the screen history and leaves only Home, so Back can't return to the game.
                props.navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
            }}>
                <Text>Return to Home Screen</Text>
            </Pressable>
            <Text style={styles.text}>Credits:</Text>
            <Text>Game made by: Elliot, Hieu, Ignacio, Bradley</Text>
            <Text style={styles.text}>Hope you guys enjoy</Text>
            <Pressable onPress={() => props.onClose()}>
                <Image style={styles.homeScreenButton} source={require("../../assets/Apps/home-screen-button.png")}/>
            </Pressable>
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
    button: {
    backgroundColor: '#f3dda9',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#000000'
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
  }
  

  
});

export default SettingsModal;