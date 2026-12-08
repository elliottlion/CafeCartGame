import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import StartScreen from './src/screens/StartScreen';
import Home from './src/screens/Home';
import House from './src/screens/House';
import Town from './src/screens/Town';
import Park from './src/screens/Park';
import Cart from './src/screens/Cart';
import Grocery from './src/screens/Grocery';
import Kitchen from './src/screens/Kitchen';
import Locations from './src/screens/Locations';
import { CharacterCreateProvider } from './src/contexts/CharacterCreateContext';
import PhoneButton from './src/components/PhoneButton';
const Stack = createNativeStackNavigator();

function RootNavigator() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator initialRouteName="Home">
        {/* Home is the title screen, so it has no header bar. The "title" option sets the text in each screen's header. */}
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="StartScreen" component={StartScreen} options={{ title: 'Create Character' }} />
        <Stack.Screen name="House" component={House} options={{ headerShown: false }} />
        <Stack.Screen name="Locations" component={Locations} options={{ title: 'Where to?' }} />
        <Stack.Screen name="Town" component={Town} options={{ headerShown: false }} />
        <Stack.Screen name="Park" component={Park} />
        <Stack.Screen name="Cart" component={Cart} />
        <Stack.Screen name="Grocery" component={Grocery} options={{ headerShown: false }} />
        <Stack.Screen name="Kitchen" component={Kitchen} />
      </Stack.Navigator>
      <PhoneButton navigation={navigation} />
    </View>
  );
}

export default function App(){
  return(
    <>


      <StatusBar style = "auto" />

      <CharacterCreateProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </CharacterCreateProvider>
    </>
  );
}

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
