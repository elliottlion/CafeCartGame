//a simple login and start game
import { StatusBar } from 'expo-status-bar';
import {useState, useRef, useContext} from 'react';
import { StyleSheet, Text, View, Pressable, Image, FlatList } from 'react-native';
import DropdownBox from '../components/CCDropDownBoxes';
import ViewShot from 'react-native-view-shot'
import CharacterCreateContext from '../contexts/CharacterCreateContext';
import CharacterCreate from './CharacterCreate';


const Play_Menu = "StartScreen";
const Character_Creation_Menu = "CharacterCreation";
const Name_Menu = "Name_Menu";

//Placeholder assets from https://drawdojo.com/templates/character-design-template/?utm_source=chatgpt.com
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

//Same with the rest, can replace as well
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


const customizationOptions = [
    {id: "bodyType", title: "Body Type", items: bodyTypeOptions},
    {id: "skinTone", title: "Skin Tone", items: skinToneOptions},
    {id: 'hairStyle', title: "Hair Style", items: hairStyleOptions},
    //Two duplicates to test FlatList can replace later with the other options
    //{id: "skinTone", title: "Skin Tone", items: skinToneOptions},
    //{id: "skinTone", title: "Skin Tone", items: skinToneOptions}
]



//Screen will contain both the PlayMenu and CharacterCreation in order to allow player to go back to the PlayMenu without messing
//Stack Navigation adding the CharacterCreation to the stack. 
const StartScreen = ({navigation}) => {

    //State manager for gameState
    const [gameState, setGameState] = useState(Play_Menu);

    const characterRef = useRef(null);
    //This line below uses the data from context which if posted will print out the saved image
    //<Image source={{uri: data}} style={{width: 200, height: 300}}/>
    const {data, changeSavedCharacterUri, data2, changeCustomizationBool} = useContext(CharacterCreateContext);

    //Keep track of the selected appearance options
    const [character, setCharacter] = useState({
        bodyType: null,
        skinTone: "#F6D7C3",
        hairStyle: null,
        eyeShape: null,
        mouth: null,
        nose: null,
    });

    //Change the currently selected appearance
    const onSelect = (category, item) => {
        setCharacter(prev => ({...prev, [category]: item}));
    };

    //This works just need to send this to the provider/context maybe to store the uri  
    const handleSaveCharacter = async () => {
        if(!characterRef.current) return;

        try{
            const tempUri = await characterRef.current.capture();

            //console.log('Saved merged character URI:', tempUri);
            //Make it so that the tempUri gets send to the next screens using navigation props.
            //setSavedCharacterUri(tempUri);
            changeSavedCharacterUri(tempUri);
        } catch (error){
            console.error('Failed to capture character: ', error);
        }
    };

    var whatToDisplay;

    //Check which state the game is in and display whats appropriate
    switch(gameState){

        case(Play_Menu):
            //Currently displays just a basic text and button to go to next screen for now as placeholder
            //Needs the cart image in the background when made and then safeareacontext for the button probably
            whatToDisplay = <>
            <View style ={styles.container}>

                {/*Placeholder cafe cart image. Replace whenever the actual one is ready.*/}
                <Image source={require("../../assets/pngtree-coffee-cart-vector-png-image_13797154.png")} style ={styles.startImage} resizeMode='contain'/>

                <Pressable onPress={() => data2 ? navigation.navigate('Home') : setGameState(Character_Creation_Menu)}>
                    <Text style={styles.playButton}>Start Game!</Text>
                </Pressable>

            </View>
            </>
            break;

        case(Character_Creation_Menu):
        //Background color probably needs to be changed as well but this section displays the top half as the customization options and then the bottom as a preview
            whatToDisplay = <>

            <View style ={[styles.background, {backgroundColor: 'white'}]}>

                <View style={styles.customizationSection}>
                    <FlatList data={customizationOptions} keyExtractor={(item) => item.id} renderItem={({item}) => (
                        <DropdownBox title={item.title} itemarray={item.items} onSelect={(selectedItem) => onSelect(item.id, selectedItem)}/>
                        )
                    }/>
                </View>

                <View style={styles.displaySection}>
                    {character.bodyType && (
                        <>
                        <ViewShot ref={characterRef} options={{format: 'png', quality: 1.0, result: 'tmpfile'}} style={styles.characterPreview}>
                            <Image source={character.bodyType.mask} style={[styles.characterImage, {tintColor: character.skinTone}]} resizeMode='contain'/>
                            <Image source={character.bodyType.source} style={[styles.characterImage, {zIndex: 1}]} resizeMode='contain'/>    
                            {character.hairStyle && (
                                <Image source={character.hairStyle.source} style={styles.hair}/>    
                            )}
     
                        </ViewShot> 

                        <Pressable onPress={async () => {
                            await handleSaveCharacter();
                            //setFinishedCustomization(true);
                            //console.log(data);
                            //navigation.navigate('Home');
                            changeCustomizationBool(true);
                            console.log(data2);
                            setGameState(Name_Menu)
                            }} style={styles.saveButton}>
                            <Text style={styles.saveButtonText}>Finish Character</Text>
                        </Pressable>
                        </>       
                    )}
                </View>


            </View>

            </>
            break;

            case(Name_Menu):
                whatToDisplay = <>
                
                

                </>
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
  },
  customizationSection: {
    flex: 1,
    alignItems: 'center'
  },
  displaySection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 3, 
    borderColor: "#D28A8C"
  },
  characterImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0
  },
  characterPreview: {
    flex: 1,
    width:250,
    height:400,
    position: 'relative'
  },
  hair: {
    width: 35,
    height: 35,
    position: 'absolute',
    left: 107,
    top: 5,
    zIndex: 2
  },
  saveButtonText: {
    width: 100,
    height: 100,
  }

});
