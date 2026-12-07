//the phone modal, accessed from a circular button that should always be at the bottom of the screen when not in the cart 
//navigation to the cart social, learnstuff, and settings are my base goals
//after accomplishments we can focus on cooler stuff like contacts, mobile orders, ect

//Imports for social, learnstuff, and settings

import {Text, View, StyleSheet, FlatList} from 'react-native';

const PhoneModual = (props) => {
  
    const phoneApps = [
        {id: 'CartSocial', render: () => ({/*<CartSocial/> once the cart social module is made me imported remove comment */})},
        {id: 'LearnStuff', render: () => ({/*<LearnStuff /> same as above */})},
        {id: 'Settings', render: () => ({/*<Settings/>*/})}
    ]
  
    return (

  <View style={styles.container}>
        {/*Here is where the different apps would be called in their own components assuming they are all their own pressable*/}
        <FlatList data={phoneApps} keyExtractor={(item => item.id)} renderItem={({item}) => item.render()}/>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f3dda9',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
    width: '80%',
    height: '80%',
    borderWidth: 3,
    borderColor: '#000000'
  },
  

  
});

export default PhoneModual;