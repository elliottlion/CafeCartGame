//the cart screen
import { useContext } from 'react';
import {Text, View, StyleSheet} from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import PlayerCharacter from '../components/PlayerCharacter';

const Cart = ({ navigation }) => {
  //data3 is the character name from CharacterCreateContext; "Player" if no name was entered
  const { data3 } = useContext(CharacterCreateContext);
  const name = data3 || 'Player';

  return (
  <View style={styles.container}>
    <Text style={styles.text}>{name} is in the Cart</Text>
    {/* The player's character, standing at the bottom of the screen */}
    <PlayerCharacter />
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#efba73',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
  },

   text: {
    fontFamily: 'Arial',
    fontSize: 20 ,
  }
});

export default Cart;