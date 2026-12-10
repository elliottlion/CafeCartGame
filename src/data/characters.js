//The characters you can pick on the "Choose your character" screen.
//They live in their own file because two places need them:
//  - StartScreen shows them as choices
//  - PlayerCharacter draws the one you picked on every screen
//
//Only the short id (like "bradley") gets saved to the phone. When the game loads,
//we look the id up here to find the right picture again.

export const characterOptions = [
    {id: "ignacio", name: "Ignacio", source: require("../img/Ignacio.png")},
    {id: "elliott", name: "Elliott", source: require("../img/Elliott8.png")},
    {id: "hieu", name: "Hieu", source: require("../img/hieu8.png")},
    {id: "bradley", name: "Bradley", source: require("../img/Bradley-1.png.png")},
];

//Find a character by its id. Gives back undefined if the id isn't in the list
//(for example an old save from before this list existed).
export function getCharacterById(id) {
    return characterOptions.find((option) => option.id === id);
}
