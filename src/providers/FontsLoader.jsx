import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { FONT_MAP } from '../theme/fonts';

SplashScreen.preventAutoHideAsync(); 

export default function FontsLoader({ children }) {
  const [loaded, error] = useFonts(FONT_MAP);

  React.useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null; 
  return children;
}
