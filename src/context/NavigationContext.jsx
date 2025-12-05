import { createContext, useContext } from "react";

export const NavigationContext = createContext();

export const useNavigation = () => {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error("useNavigation must be used inside a provider");
  return ctx;
};
