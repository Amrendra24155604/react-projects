import { createContext, useContext } from "react";

export const ThemeContext = createContext({
    themeMode:"light",
    darkTheme:() => {},
    lightTheme:() => {},
})

export const ThemeProvider = ThemeContext.Provider
//.Provider is a component that comes with that context. It’s used to “provide” a value to any nested components that consume the context.

//custom hook:
export default function useTheme(){
    return useContext(ThemeContext)
}