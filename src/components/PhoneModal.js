//the phone modal, accessed from a circular button that should always be at the bottom of the screen when not in the cart 
//navigation to the cart social, learnstuff, and settings are my base goals
//after accomplishments we can focus on cooler stuff like contacts, mobile orders, ect

//made changes to the visuals, can be changed later.. removed the console.log calls so it's not printing a bunch of stuff to the log whenever i use it. -elliott

// Add Imports for social, learnstuff, and settings
import { useState } from 'react';
import {Text, View, StyleSheet, FlatList, Pressable, Image} from 'react-native';
import SettingsModal from './SettingsModal';
import LearnStuff from './Learnstuff';
import InventoryApp from './InventoryApp';
import CookApp from './CookApp';

const PhoneModual = (props) => {
  
    const [selectedApp, setSelectedApp] = useState(null);

    const phoneApps = [
       // {id: 'CartSocial', render: () => ({/*<CartSocial/> once the cart social module is made me imported remove comment */})},
        {id: 'LearnStuff', render: () => (<View style={styles.row}>
          <Pressable onPress={() => [setSelectedApp('LearnStuff')]}>
          <Image source={require("../../assets/Apps/learnstuff.png")} style={styles.appIcon}/>
          </Pressable>
          <Text>LearnStuff</Text>
        </View>)},
        {id: 'Settings', render: () => (<View style={styles.row}><Pressable onPress={() => {setSelectedApp('Settings')}}>
          <Image source={require("../../assets/Apps/settings-icon.jpg") } style={styles.appIcon}/>
          </Pressable>
          <Text>Settings</Text>
          </View>
          )},
        //Inventory has no picture file yet, so its icon is a backpack emoji inside a rounded box
        {id: 'Inventory', render: () => (<View style={styles.row}>
          <Pressable accessibilityRole="button" accessibilityLabel="Inventory" onPress={() => {setSelectedApp('Inventory')}}>
            <View style={[styles.appIcon, styles.emojiIcon]}>
              <Text style={styles.emojiIconText}>🎒</Text>
            </View>
          </Pressable>
          <Text>Inventory</Text>
          </View>
          )},
        //Cook also uses an emoji icon (a frying pan) until someone draws a picture for it
        {id: 'Cook', render: () => (<View style={styles.row}>
          <Pressable accessibilityRole="button" accessibilityLabel="Cook" onPress={() => {setSelectedApp('Cook')}}>
            <View style={[styles.appIcon, styles.emojiIcon]}>
              <Text style={styles.emojiIconText}>🍳</Text>
            </View>
          </Pressable>
          <Text>Cook</Text>
          </View>
          )},
    ]
  
    const renderSelectedApp = () => {
        switch(selectedApp){
            case 'CartSocial': return null; //Replace with <CartSocial/> make sure to add onclose
            //LearnStuff's home button calls props.onClose(), so it MUST be given an onClose (it crashed without one)
            case 'LearnStuff': return <LearnStuff onClose={() => setSelectedApp(null)}/>
            case 'Inventory': return <InventoryApp onClose={() => setSelectedApp(null)}/>
            case 'Cook': return <CookApp onClose={() => setSelectedApp(null)}/>
            //onClose goes back to the phone's app list; closePhone puts the whole phone away
            case 'Settings': return <SettingsModal navigation={props.navigation} onClose={() => setSelectedApp(null)} closePhone={props.onClose}/>
            default: return null;
        }
    }

    return (

  <View style={styles.container}>
        {selectedApp === null ? (
        <>
            <FlatList data={phoneApps} keyExtractor={(item => item.id)} renderItem={({item}) => item.render()} numColumns={3} contentContainerStyle={styles.appFormat}/>
                <Pressable onPress={() => props.onClose()}>
                <Image style={styles.powerButton} source={require("../../assets/Apps/home-screen-button.png")}/>
            </Pressable>
        </>
    ) : renderSelectedApp()}

  </View>
);
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f3dda9',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
    //I assume that we are only covering part of the screen
    //If not can change width and height to 100% and the zIndex can be removed
    zIndex: 5,
    width: '90%',
    height: '90%',
    borderWidth: 3,
    borderColor: '#000000',
    borderRadius: 15,
    
  },
  appIcon: {
    width: 90,
    height: 90,
    margin: 5,
    resizeMode: 'contain'
  },
  appFormat: {
    alignItems: 'center',
  },  
  powerButton:{
    width: 75,
    height: 75,
    position: 'absolute',
    top: -80,
    left: -30
  },
  emojiIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5A2B',
    borderRadius: 18,
  },
  emojiIconText: {
    fontSize: 52,
  },
  row: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  

  
});

export default PhoneModual;