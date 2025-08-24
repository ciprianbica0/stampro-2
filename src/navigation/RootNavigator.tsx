import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import HomeStackScreen from './home/HomeStackScreen';
import CardsScreen from '../screens/Cards';
import ScanScreen from '../screens/Scan';
import SettingsScreen from '../screens/Settings';
import type { RootTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let name: React.ComponentProps<typeof Ionicons>['name'] = 'home-outline';
            if (route.name === 'HomeStack') name = 'home-outline';
            if (route.name === 'Cards') name = 'card-outline';
            if (route.name === 'Scan') name = 'scan-outline';
            if (route.name === 'Settings') name = 'settings-outline';
            return <Ionicons name={name} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#4F46E5',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: [{ height: 64, paddingVertical: 8 }, null],
          tabBarLabelStyle: { fontSize: 12 },
        })}
      >
        <Tab.Screen name="HomeStack" component={HomeStackScreen} options={{ title: 'Home' }} />
        <Tab.Screen name="Cards" component={CardsScreen} />
        <Tab.Screen name="Scan" component={ScanScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
