import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { usePathContext } from './path-context';

type ContextValue = ReturnType<typeof usePathContext>;

const Context = createContext<ContextValue | null>(null);

const DaylightProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const path = usePathContext();

  const value = { ...path };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useDaylightContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useDaylightContext needs the DaylightProvider around it.');
  }

  return context;
};

export { DaylightProvider, useDaylightContext };
