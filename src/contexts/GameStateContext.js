import React, { useState } from 'react';
import { INITIAL_DAY } from '../components/Day';

export const STARTING_MONEY = 50;

const GameStateContext = React.createContext(null);

export function GameStateProvider({ children }) {
  const [day, setDay] = useState(INITIAL_DAY);
  const [money, setMoney] = useState(STARTING_MONEY);
  const [inventory, setInventory] = useState({});

  return (
    <GameStateContext.Provider
      value={{
        day,
        changeDay: setDay,
        money,
        changeMoney: setMoney,
        inventory,
        changeInventory: setInventory,
      }}
    >
      {children}
    </GameStateContext.Provider>
  );
}

export default GameStateContext;
