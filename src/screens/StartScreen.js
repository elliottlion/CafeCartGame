//a simple login and start game
import {useState, useContext} from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import GameStateContext, { STARTING_MONEY } from '../contexts/GameStateContext';
import { INITIAL_DAY } from '../components/Day';
import { saveGame } from '../storage/saveGame';
//The four characters you can choose from (shared with PlayerCharacter, which draws the one you pick)
import { characterOptions } from '../data/characters';



const Play_Menu = "StartScreen";
const Character_Creation_Menu = "CharacterCreation";

/* Legacy layered character creator, retained but disabled.
const bodyTypeOptions = [
    {name: "Male", source: require("../../assets/BodyTypes/male_front_centered_blue_transparent.png"), mask: require("../../assets/BodyTypes/male_skin_mask.png")},
    {name: "Female", source: require("../../assets/BodyTypes/female_front_centered_blue_transparent.png"), mask: require("../../assets/BodyTypes/female_skin_mask.png")},

]

//Can replace these as well
const skinToneOptions = [
    {name: "#F6D7C3", source: require("../../assets/SkinTones/skin_tone_very_light_F6D7C3.png")},
    {name: "#EBC09F", source: require("../../assets/SkinTones/skin_tone_light_EBC09F.png")},
    {name: "#D9A27C", source: require("../../assets/SkinTones/skin_tone_light_medium_D9A27C.png")},
    {name: "#C4875F", source: require("../../assets/SkinTones/skin_tone_medium_C4875F.png")},
    {name: "#A96F4F", source: require("../../assets/SkinTones/skin_tone_medium_tan_A96F4F.png")},
    {name: "#85563E", source: require("../../assets/SkinTones/skin_tone_tan_85563E.png")},
    {name: "#603F2E", source: require("../../assets/SkinTones/skin_tone_deep_603F2E.png")},
    {name: "#3D2922", source: require("../../assets/SkinTones/skin_tone_very_deep_3D2922.png")},
]

//Same with the rest, can replace as well (made with ai)
//Some hair numbers are missing because they didn't work with the same absolute position
const hairStyleOptions = [
    {name: "Hair01", source: require("../../assets/Hairs/01_hair.png")},
    {name: "Hair02", source: require("../../assets/Hairs/02_hair.png")},
    {name: "Hair03", source: require("../../assets/Hairs/03_hair.png")},
    {name: "Hair04", source: require("../../assets/Hairs/04_hair.png")},
    {name: "Hair05", source: require("../../assets/Hairs/05_hair.png")},
    {name: "Hair06", source: require("../../assets/Hairs/06_hair.png")},
    {name: "Hair07", source: require("../../assets/Hairs/07_hair.png")},
    {name: "Hair08", source: require("../../assets/Hairs/08_hair.png")},
    {name: "Hair09", source: require("../../assets/Hairs/09_hair.png")},
    {name: "Hair10", source: require("../../assets/Hairs/10_hair.png")},
    {name: "Hair11", source: require("../../assets/Hairs/11_hair.png")},
    {name: "Hair12", source: require("../../assets/Hairs/12_hair.png")},
    {name: "Hair13", source: require("../../assets/Hairs/13_hair.png")},
    {name: "Hair14", source: require("../../assets/Hairs/14_hair.png")},    
    {name: "Hair15", source: require("../../assets/Hairs/15_hair.png")}, 
    {name: "Hair16", source: require("../../assets/Hairs/16_hair.png")}, 
    {name: "Hair17", source: require("../../assets/Hairs/17_hair.png")}, 
    {name: "Hair19", source: require("../../assets/Hairs/19_hair.png")}, 
    {name: "Hair22", source: require("../../assets/Hairs/22_hair.png")}, 
    {name: "Hair23", source: require("../../assets/Hairs/23_hair.png")}, 
    {name: "Hair25", source: require("../../assets/Hairs/25_hair.png")}, 
    {name: "Hair26", source: require("../../assets/Hairs/26_hair.png")}, 
    {name: "Hair27", source: require("../../assets/Hairs/27_hair.png")}, 
    {name: "Hair28", source: require("../../assets/Hairs/28_hair.png")}, 
    {name: "Hair29", source: require("../../assets/Hairs/29_hair.png")}, 
    {name: "Hair41", source: require("../../assets/Hairs/41_hair.png")}, 

]
//cam replace made with ai
const characterFacesOptions = [
    {name: "Face01", source: require("../../assets/characterFaces/face_features_01.png") },
    {name: "Face02", source: require("../../assets/characterFaces/face_features_02.png") },
    {name: "Face03", source: require("../../assets/characterFaces/face_features_03.png") },
    {name: "Face04", source: require("../../assets/characterFaces/face_features_04.png") },
    {name: "Face05", source: require("../../assets/characterFaces/face_features_05.png") },
    {name: "Face06", source: require("../../assets/characterFaces/face_features_06.png") },
    {name: "Face07", source: require("../../assets/characterFaces/face_features_07.png") },
    {name: "Face08", source: require("../../assets/characterFaces/face_features_08.png") },
    {name: "Face09", source: require("../../assets/characterFaces/face_features_09.png") },
    {name: "Face10", source: require("../../assets/characterFaces/face_features_10.png") },
    {name: "Face12", source: require("../../assets/characterFaces/face_features_12.png") },
    {name: "Face13", source: require("../../assets/characterFaces/face_features_13.png") },
    {name: "Face14", source: require("../../assets/characterFaces/face_features_14.png") },
    {name: "Face15", source: require("../../assets/characterFaces/face_features_15.png") },
    {name: "Face16", source: require("../../assets/characterFaces/face_features_16.png") },
    {name: "Face17", source: require("../../assets/characterFaces/face_features_17.png") },
    {name: "Face18", source: require("../../assets/characterFaces/face_features_18.png") },
    {name: "Face19", source: require("../../assets/characterFaces/face_features_19.png") },
    {name: "Face20", source: require("../../assets/characterFaces/face_features_20.png") },
    {name: "Face21", source: require("../../assets/characterFaces/face_features_21.png") },
    {name: "Face22", source: require("../../assets/characterFaces/face_features_22.png") },
    {name: "Face24", source: require("../../assets/characterFaces/face_features_24.png") },
    {name: "Face25", source: require("../../assets/characterFaces/face_features_25.png") },
    {name: "Face26", source: require("../../assets/characterFaces/face_features_26.png") },
    {name: "Face27", source: require("../../assets/characterFaces/face_features_27.png") },
    {name: "Face28", source: require("../../assets/characterFaces/face_features_28.png") },
    {name: "Face29", source: require("../../assets/characterFaces/face_features_29.png") },
    {name: "Face30", source: require("../../assets/characterFaces/face_features_30.png") },
    {name: "Face31", source: require("../../assets/characterFaces/face_features_31.png") },
    {name: "Face32", source: require("../../assets/characterFaces/face_features_32.png") },
    {name: "Face33", source: require("../../assets/characterFaces/face_features_33.png") },
    {name: "Face34", source: require("../../assets/characterFaces/face_features_34.png") },
    {name: "Face35", source: require("../../assets/characterFaces/face_features_35.png") },
    {name: "Face36", source: require("../../assets/characterFaces/face_features_36.png") },
    {name: "Face38", source: require("../../assets/characterFaces/face_features_38.png") },
    {name: "Face40", source: require("../../assets/characterFaces/face_features_40.png") },
    {name: "Face41", source: require("../../assets/characterFaces/face_features_41.png") },
    {name: "Face43", source: require("../../assets/characterFaces/face_features_43.png") },
    {name: "Face45", source: require("../../assets/characterFaces/face_features_45.png") },
    {name: "Face46", source: require("../../assets/characterFaces/face_features_46.png") },

]
//can replace made with ai
const maleClothingOptions = [
    {name: "MaleClothing01", source: require("../../assets/MaleClothing/maleclothes_01.png")},
    {name: "MaleClothing02", source: require("../../assets/MaleClothing/maleclothes_02.png")},
]
//can replace made with ai
const femaleClothingOptions = [
    {name: "FemaleClothing02", source: require("../../assets/FemaleClothing/femaleclothes_02.png")},
    {name: "FemaleClothing05", source: require("../../assets/FemaleClothing/femaleclothes_05.png")},
    {name: "FemaleClothing06", source: require("../../assets/FemaleClothing/femaleclothes_06.png")},
]
const customizationOptions = [
    {id: "bodyType", title: "Body Type", category: "bodyType", items: bodyTypeOptions},
    {id: "skinTone", title: "Skin Tone", category: "skinTone", items: skinToneOptions},
    {id: 'hairStyle', title: "Hair Style", category: "hairStyle", items: hairStyleOptions},
    {id: "face", title: "Faces", category: "face", items: characterFacesOptions},
    {id: "maleClothes", title: "Male", category: "clothes", items: maleClothingOptions},
    {id: "femaleClothes", title: "Female", category: "clothes", items: femaleClothingOptions},
]
*/




//Screen will contain both the PlayMenu and CharacterCreation in order to allow player to go back to the PlayMenu without messing
//Stack Navigation adding the CharacterCreation to the stack. 
const StartScreen = ({navigation}) => {

    //State manager for gameState
    //Starts on character creation because Home's "New Game" button brings you here.
    const [gameState, setGameState] = useState(Character_Creation_Menu);

    //This line below uses the data from context which if posted will print out the saved image
    //<Image source={{uri: data}} style={{width: 200, height: 300}}/>
    //data = saved character picture URI, data2 = finished customizing?, data3 = character name
    const {data2, changeCustomizationBool, changeCharacterName, changeCharacterId} = useContext(CharacterCreateContext);
    const {changeDay, changeMoney, changeInventory} = useContext(GameStateContext);

    const [selectedCharacter, setSelectedCharacter] = useState(null);

    //"Finish Character" starts the game right away. There's no naming step any more:
    //each character already has a name (Ignacio, Elliott, Hieu, Bradley), so we use that.
    const startGame = async () => {
        //Remember WHICH character was picked (just its id, like "bradley").
        //PlayerCharacter uses this id to draw the same picture on every screen.
        changeCharacterId(selectedCharacter.id);
        changeCharacterName(selectedCharacter.name);
        changeCustomizationBool(true);
        //A new game starts with the starting cash and nothing in the inventory
        changeDay(INITIAL_DAY);
        changeMoney(STARTING_MONEY);
        changeInventory({});
        //Write the new game to the phone's storage so Load Game can find it later.
        //(This overwrites any older save; Home warns about that before New Game.)
        await saveGame({
            characterName: selectedCharacter.name,
            characterId: selectedCharacter.id,
        });
        // replace swaps this screen for the House, so going back from the House
        // returns to Home instead of back into character creation
        navigation.replace('House');
    };

    var whatToDisplay;

    //Check which state the game is in and display whats appropriate
    switch(gameState){

        case(Play_Menu):
            whatToDisplay = <>
            <View style ={styles.container}>

                <Image source={require("../../assets/pngtree-coffee-cart-vector-png-image_13797154.png")} style ={styles.startImage} resizeMode='contain'/>

                <Pressable onPress={() => data2 ? navigation.popTo('Home') : setGameState(Character_Creation_Menu)}>
                    <Text style={styles.playButton}>Start Game!</Text>
                </Pressable>
            </View>
            </>
            break;

        case(Character_Creation_Menu):
            whatToDisplay = <>
            <View style={styles.background}>
                <Text style={styles.selectionTitle}>Choose your character</Text>
                <View style={styles.optionsGrid}>
                    {characterOptions.map((option) => (
                        <Pressable
                            key={option.id}
                            accessibilityRole="button"
                            accessibilityState={{selected: selectedCharacter?.id === option.id}}
                            onPress={() => setSelectedCharacter(option)}
                            style={[
                                styles.characterOption,
                                selectedCharacter?.id === option.id && styles.selectedCharacterOption,
                            ]}
                        >
                            <Image source={option.source} style={styles.characterOptionImage} resizeMode="contain"/>
                            <Text style={styles.characterOptionName}>{option.name}</Text>
                        </Pressable>
                    ))}
                </View>

                {selectedCharacter && (
                    <View style={styles.displaySection}>
                        <View style={styles.characterPreview}>
                            <Image source={selectedCharacter.source} style={styles.characterImage} resizeMode="contain"/>
                        </View>
                        <Pressable
                            onPress={startGame}
                            style={styles.saveButton}
                        >
                            <Text style={styles.saveButtonText}>Finish Character</Text>
                        </Pressable>
                    </View>
                )}
            </View>

            </>
            break;

    }
    
    return whatToDisplay;

}

export default StartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDBA90',
    alignItems: 'center',
    //Change when theres an actual image avaliable instead of text
    justifyContent: 'center',
  },
  startImage:{
    width: '100%',
    height: '90%',
  },
  playButton:{
    borderWidth: 5,
    borderColor: '#D28A8C',
    backgroundColor: '#EEBEC6',
    fontSize: 40,
    
  },
  text: {
    fontSize: 40
  },
  background: {
    flex: 1,
    backgroundColor: '#FDBA90',
    alignItems: 'center',
    padding: 12,
  },
  selectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  optionsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  characterOption: {
    width: '48%',
    height: 128,
    marginBottom: 8,
    padding: 6,
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#D28A8C',
    borderRadius: 10,
  },
  selectedCharacterOption: {
    borderColor: '#7B3F61',
    borderWidth: 4,
  },
  characterOptionImage: {
    flex: 1,
    width: '100%',
  },
  characterOptionName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  displaySection: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    borderTopWidth: 3,
    borderColor: "#D28A8C",
  },
  characterImage: {
    width: '100%',
    height: '100%',
  },
  characterPreview: {
    width: 150,
    height: 190,
  },
  saveButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#EEBEC6',
    borderColor: '#D28A8C',
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
