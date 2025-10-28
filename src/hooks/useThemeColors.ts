import React from 'react'
import { ThemeProvider } from '../context/themeProvider';
import { Color } from '../constant/color';


export default function useThemeColors() {
    const { theme, settheme }: any = React.useContext(ThemeProvider);

    const isDark = theme ? true : false;
    const bg = theme ? Color.primaryblack : Color.white
    const txt = theme ? Color.white : Color.primaryblack

    return { bg, txt, settheme, isDark, theme }
}
