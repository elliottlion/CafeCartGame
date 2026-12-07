//park screen, cart will be here 
import { useContext } from 'react';
import {Text, View, StyleSheet} from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import PlayerCharacter from '../components/PlayerCharacter';

const Park = ({ navigation }) => {
  //data3 is the character name from CharacterCreateContext; "Player" if no name was entered
  const { data3 } = useContext(CharacterCreateContext);
  const name = data3 || 'Player';

  return (
  <View style={styles.container}>
    <Text style={styles.text}>{name} is in the Park</Text>
    {/* The player's character, standing at the bottom of the screen */}
    <PlayerCharacter />
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5a3d3',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
  },

   text: {
    fontFamily: 'Arial',
    fontSize: 20 ,
  }
});

export default Park;