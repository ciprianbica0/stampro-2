import React from 'react';
import { SafeAreaView, View, TouchableOpacity, Text } from 'react-native';
import tw from 'twrnc';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function SettingsScreen() {
  const items = [
    { id: 's1', label: 'Account' },
    { id: 's2', label: 'Notifications' },
    { id: 's3', label: 'Help & Support' },
    { id: 's4', label: 'Sign out' },
  ];

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50 p-4`}>
      <View style={tw`bg-white rounded-2xl shadow p-2`}> 
        {items.map(i => (
          <TouchableOpacity key={i.id} style={tw`p-4 border-b border-gray-100 flex-row items-center justify-between`}>
            <Text style={tw`text-base text-gray-800`}>{i.label}</Text>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
