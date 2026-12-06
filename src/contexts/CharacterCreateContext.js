    import React, {useState} from 'react';

    const CharacterCreateContext = React.createContext();

    export const CharacterCreateProvider = ({children}) => {

    const [savedCharacterUri, setSavedCharacterUri] = useState(null);
    const [finishedCustomization, setFinishedCustomization] = useState(false);
    const [characterName, setCharacterName] = useState("");

    const changeSavedCharacterUri = (uri) => {
        setSavedCharacterUri(uri);
    }
    
    const changeCustomizationBool = (bool) => {
        setFinishedCustomization(bool);
    }

    const changeCharacterName = (name) => {
        setCharacterName(name);
    }

        return <CharacterCreateContext.Provider
         value={{data: savedCharacterUri, changeSavedCharacterUri: changeSavedCharacterUri,
                data2: finishedCustomization, changeCustomizationBool: changeCustomizationBool,
                data3: characterName, changeCharacterName : changeCharacterName,
         }}
         >

            {children}

        </CharacterCreateContext.Provider>
    };

    export default CharacterCreateContext;