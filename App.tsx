import React, { useMemo } from 'react'
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import Navigation from './src/routes/navigation';
import { ThemeProvider } from './src/context/themeProvider';
import { Appearance, useColorScheme } from 'react-native';
// import { Storage } from './src/storage/storageConfig';


const App = () => {
  const user_mobileTheme: any = useColorScheme() == "dark" ? true : false
  console.log("user_mobileTheme")
  const [theme, settheme] = React.useState(user_mobileTheme);
  const value: any = useMemo(() => ({ theme, settheme }), [theme, settheme]);


  // React.useEffect(() => {
  //   if (!Storage.getString('theme')) {
  //     Storage.set('theme', user_mobileTheme);
  //   }
  // }, [])


  React.useEffect(() => {
    const listerner = Appearance.addChangeListener(({ colorScheme }) => {
      settheme(colorScheme == "dark" ? true : false);
      console.log(colorScheme)
    });
    return () => {
      listerner.remove();
    };
  }, [theme]);

  return (
    <Provider store={store}>
      <ThemeProvider.Provider value={value}>
        <Navigation />
      </ThemeProvider.Provider>
    </Provider>
  )
}
export default App