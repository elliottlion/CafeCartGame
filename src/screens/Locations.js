//Location picker: opened from the "Where to?" button in Town.
//Each button opens that location's screen.
import { useContext } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';

//One entry per place. "screen" must match the name used in App.js's <Stack.Screen name="...">
const places = [
  { screen: 'Town', label: 'Town' },
  { screen: 'Park', label: 'Park' },
  { screen: 'Cart', label: 'Cart' },
  { screen: 'Grocery', label: 'Grocery Store' },
  { screen: 'Kitchen', label: 'Kitchen' },
  //Labeled "House" (not "Home") so it isn't confused with the Home title screen
  { screen: 'House', label: 'House' },
];

const Locations = ({ navigation }) => {
  //data3 is the character name saved in CharacterCreateContext. Fall back to "Player" if empty.
  const { data3 } = useContext(CharacterCreateContext);
  const name = data3 || 'Player';

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>Where should {name} go?</Text>

      {/* Build one button per place instead of writing five copies by hand */}
      {places.map((place) => (
        <Pressable
          key={place.screen}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => navigation.navigate(place.screen)}
        >
          <Text style={styles.buttonText}>{place.label}</Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDBA90',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  prompt: {
    fontSize: 26,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    width: '70%',
    alignItems: 'center',
    paddingVertical: 12,
    marginVertical: 8,
    borderWidth: 5,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 24,
  },
});

export default Locations;
