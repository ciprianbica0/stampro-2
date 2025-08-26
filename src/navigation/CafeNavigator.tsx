import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import OffersScreen from '../screens/Offers';
import SettingsScreen from '../screens/Settings';
import ScanScreen from '../screens/Scan';
import CreateOfferScreen from '../screens/CreateOffer';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function CafeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let name: React.ComponentProps<typeof Ionicons>['name'] = 'home-outline';
          if (route.name === 'Offers') name = 'pricetag-outline';
          if (route.name === 'Settings') name = 'settings-outline';
          if (route.name === 'Scan') name = 'scan-outline';
          return <Ionicons name={name} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#059669',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: [{ height: 64, paddingVertical: 8 }, null],
        tabBarLabelStyle: { fontSize: 12 },
      })}
    >
      <Tab.Screen name="Offers" component={OffersScreen} />
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function CafeNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CafeTabs" component={CafeTabs} />
      <Stack.Screen name="CreateOffer" component={CreateOfferScreen} />
    </Stack.Navigator>
  );
}