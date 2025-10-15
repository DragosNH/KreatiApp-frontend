import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FontsLoader from './src/providers/FontsLoader';

import HomeScreen from './src/screens/HomeScreen';
import MainScreen from './src/screens/MainScreen';
import SignUp from './src/screens/SignUpScreen';
import ForgotPassword from './src/screens/ForgotPassword';
import RessetPasswordConfirmed from './src/screens/ResetPasswordConfirmed';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <FontsLoader>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="MainPage" component={MainScreen} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
          <Stack.Screen name="RessetPasswordConfirmed" component={RessetPasswordConfirmed} />
        </Stack.Navigator>
      </NavigationContainer>
    </FontsLoader>
  );
}
