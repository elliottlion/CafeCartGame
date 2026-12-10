    import React, {useState} from 'react';

    const CharacterCreateContext = React.createContext();

    export const CharacterCreateProvider = ({children}) => {

    const [savedCharacterUri, setSavedCharacterUri] = useState(null);
    const [finishedCustomization, setFinishedCustomization] = useState(false);
    const [characterName, setCharacterName] = useState("");
    const [volume, setVolume] = useState (1.0);

    //Which character was picked on the "Choose your character" screen, like "bradley".
    //The picture for it comes from src/data/characters.js.
    const [characterId, setCharacterId] = useState(null);

    const changeSavedCharacterUri = (uri) => {
        setSavedCharacterUri(uri);
    }

    const changeCustomizationBool = (bool) => {
        setFinishedCustomization(bool);
    }

    const changeCharacterName = (name) => {
        setCharacterName(name);
    }

    const changeVolume = (volume) => {
        setVolume(volume);
    }

    const changeCharacterId = (id) => {
        setCharacterId(id);
    }

        return <CharacterCreateContext.Provider
         value={{data: savedCharacterUri, changeSavedCharacterUri: changeSavedCharacterUri,
                data2: finishedCustomization, changeCustomizationBool: changeCustomizationBool,
                data3: characterName, changeCharacterName : changeCharacterName,
                data4: volume, changeVolume : changeVolume,
                characterId, changeCharacterId,
         }}
         >

            {children}

        </CharacterCreateContext.Provider>
    };

    export default CharacterCreateContext;
