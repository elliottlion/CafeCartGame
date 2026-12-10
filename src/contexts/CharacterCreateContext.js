    import React, {useState} from 'react';

    const CharacterCreateContext = React.createContext();

    //How much cash a brand new game starts with
    export const STARTING_MONEY = 50;

    export const CharacterCreateProvider = ({children}) => {

    const [savedCharacterUri, setSavedCharacterUri] = useState(null);
    const [finishedCustomization, setFinishedCustomization] = useState(false);
    const [characterName, setCharacterName] = useState("");
    const [volume, setVolume] = useState (1.0);

    //Which character was picked on the "Choose your character" screen, like "bradley".
    //The picture for it comes from src/data/characters.js.
    const [characterId, setCharacterId] = useState(null);

    //The player's cash, in dollars
    const [money, setMoney] = useState(STARTING_MONEY);

    //What the player owns. It's an object where each key is an item name and the value is how many:
    //  { "tomato": 2, "jar of pickles": 1 }
    const [inventory, setInventory] = useState({});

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

    const changeMoney = (amount) => {
        setMoney(amount);
    }

    const changeInventory = (newInventory) => {
        setInventory(newInventory);
    }

        return <CharacterCreateContext.Provider
         value={{data: savedCharacterUri, changeSavedCharacterUri: changeSavedCharacterUri,
                data2: finishedCustomization, changeCustomizationBool: changeCustomizationBool,
                data3: characterName, changeCharacterName : changeCharacterName,
                data4: volume, changeVolume : changeVolume,
                characterId, changeCharacterId,
                money, changeMoney,
                inventory, changeInventory,
         }}
         >

            {children}

        </CharacterCreateContext.Provider>
    };

    export default CharacterCreateContext;
