    import React, {useState} from 'react';

    const CharacterCreateContext = React.createContext();

    export const CharacterCreateProvider = ({children}) => {

    const [savedCharacterUri, setSavedCharacterUri] = useState(null);
    const [finishedCustomization, setFinishedCustomization] = useState(false);
    const [characterName, setCharacterName] = useState("");
    const [volume, setVolume] = useState (1.0);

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

        return <CharacterCreateContext.Provider
         value={{data: savedCharacterUri, changeSavedCharacterUri: changeSavedCharacterUri,
                data2: finishedCustomization, changeCustomizationBool: changeCustomizationBool,
                data3: characterName, changeCharacterName : changeCharacterName,
                data4: volume, changeVolume : changeVolume,
         }}
         >

            {children}

        </CharacterCreateContext.Provider>
    };

    export default CharacterCreateContext;