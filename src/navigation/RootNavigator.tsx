import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import CafeNavigator from "./CafeNavigator";
import HomeStackScreen from "./home/HomeStackScreen";
import LoginChoiceScreen from "../screens/LoginChoice";
import AuthScreen from "../screens/AuthScreen";

const RootStack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="LoginChoice" component={LoginChoiceScreen} />
        <RootStack.Screen name="AuthScreen" component={AuthScreen} />
        <RootStack.Screen name="HomeTabs" component={HomeStackScreen} />
        <RootStack.Screen name="CafeLogin" component={require("../screens/CafeLogin").default} />
        <RootStack.Screen name="CafeTabs" component={CafeNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
