
import AsyncStorage from '@react-native-async-storage/async-storage';
const SAVE_KEY = 'cafecart.save.v1';

export async function saveGame(data) {
  try {
    const save = { ...data, savedAt: new Date().toISOString() };
    await AsyncStorage.setItem(SAVE_KEY, JSON.stringify(save));
    return true;
  } catch (error) {
    console.error('Failed to save game:', error);
    return false;
  }
}

export async function loadGame() {
  try {
    const text = await AsyncStorage.getItem(SAVE_KEY);
    if (text === null) return null; //nothing saved yet
    return JSON.parse(text);        //turn the JSON text back into an object
  } catch (error) {
    console.error('Failed to load game:', error);
    return null;
  }
}

//Quick yes/no check, used to grey out the Load Game button when there's nothing to load.
export async function hasSavedGame() {
  return (await loadGame()) !== null;
}

//Remove the save completely (handy for a future "Delete save" option in settings).
export async function deleteSave() {
  try {
    await AsyncStorage.removeItem(SAVE_KEY);
  } catch (error) {
    console.error('Failed to delete save:', error);
  }
}
