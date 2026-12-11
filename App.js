import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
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
import { GameStateProvider } from './src/contexts/GameStateContext';
import PhoneButton from './src/components/PhoneButton';
const Stack = createNativeStackNavigator();

function RootNavigator() {
  const navigation = useNavigation();

  //Which screen is showing right now. Starts as 'Home' because that's the first screen.
  const [currentScreen, setCurrentScreen] = useState('Home');

  //The 'state' event fires every time the player moves to a different screen,
  //so we read the new screen's name and remember it.
  //useEffect returns the "unsubscribe" function, which stops listening if this ever goes away.
  useEffect(() => {
    const updateScreen = () => {
      //Before the navigator is ready there's no current screen yet, so keep 'Home'
      setCurrentScreen(navigation.getCurrentRoute()?.name ?? 'Home');
    };
    updateScreen(); //check once right away, in case we're already past the title screen
    return navigation.addListener('state', updateScreen);
  }, [navigation]);

  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator initialRouteName="Home">
        {/* Home is the title screen, so it has no header bar. The "title" option sets the text in each screen's header. */}
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="StartScreen" component={StartScreen} options={{ title: 'Create Character' }} />
        <Stack.Screen name="House" component={House} options={{ headerShown: false }} />
        <Stack.Screen name="Locations" component={Locations} options={{ title: 'Where to?' }} />
        <Stack.Screen name="Town" component={Town} options={{ headerShown: false }} />
        <Stack.Screen name="Park" component={Park} options={{ headerShown: false }} />
        {/* The Cart has its own Exit button. Swipe-back is off so dragging food around can't close it by accident. */}
        <Stack.Screen name="Cart" component={Cart} options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="Grocery" component={Grocery} options={{ headerShown: false }} />
        <Stack.Screen name="Kitchen" component={Kitchen} />
      </Stack.Navigator>
      {/* No phone on the title screen (New Game / Load Game); it shows everywhere else */}
      {currentScreen !== 'Home' && currentScreen !== 'StartScreen' && <PhoneButton navigation={navigation} />}
    </View>
  );
}

export default function App(){
  return(
    <>


      <StatusBar style = "auto" />

      <CharacterCreateProvider>
        <GameStateProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </GameStateProvider>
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
