// Create a context to manage global state
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface GlobalState {
  hasRangeSliderInfo: boolean;
  setHasRangeSliderInfo: React.Dispatch<React.SetStateAction<boolean>>;
}

const GlobalStateContext = createContext<GlobalState | undefined>(undefined);

interface GlobalStateProviderProps {
  children: ReactNode;
}

export const GlobalStateProvider: React.FC<GlobalStateProviderProps> = ({ children }) => {
  const [hasRangeSliderInfo, setHasRangeSliderInfo] = useState(false);

  const state: GlobalState = {
    hasRangeSliderInfo,
    setHasRangeSliderInfo,
  };

  return (
    <GlobalStateContext.Provider value={state}>
      {children}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = (): GlobalState => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider');
  }
  return context;
};