import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeStackScreen from './home/HomeStackScreen';
import CafeNavigator from './CafeNavigator';
import LoginChoiceScreen from '../screens/LoginChoice';

const RootStack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="LoginChoice" component={LoginChoiceScreen} />
        <RootStack.Screen name="HomeTabs" component={HomeStackScreen} />
        <RootStack.Screen name="CafeTabs" component={CafeNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}