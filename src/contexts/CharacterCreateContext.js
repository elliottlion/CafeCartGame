    import React, {useState} from 'react';

    const CharacterCreateContext = React.createContext();

    export const CharacterCreateProvider = ({children}) => {

    const [savedCharacterUri, setSavedCharacterUri] = useState(null);
    const [finishedCustomization, setFinishedCustomization] = useState(false);

    const changeSavedCharacterUri = (uri) => {
        setSavedCharacterUri(uri);
    }
    
    const changeCustomizationBool = (bool) => {
        setFinishedCustomization(bool);
    }

        return <CharacterCreateContext.Provider
         value={{data: savedCharacterUri, changeSavedCharacterUri: changeSavedCharacterUri,
                data2: finishedCustomization, changeCustomizationBool: changeCustomizationBool
         }}
         >

            {children}

        </CharacterCreateContext.Provider>
    };

    export default CharacterCreateContext;