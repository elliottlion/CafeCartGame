//if we get here we can make ingredients like buns, soups, and sauces for cheap
import { useContext } from 'react';
import {Text, View, StyleSheet} from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';

const Kitchen = ({ navigation }) => {
  //data3 is the character name from CharacterCreateContext; "Player" if no name was entered
  const { data3 } = useContext(CharacterCreateContext);
  const name = data3 || 'Player';

  return (
  <View style={styles.container}>
    <Text style={styles.text}>{name} is in the Kitchen</Text>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#155717',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20 ,
  },

   text: {
    fontFamily: 'Arial',
    fontSize: 20 ,
    color: 'white',
  }
});

export default Kitchen;