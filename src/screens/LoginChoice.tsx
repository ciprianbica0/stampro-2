import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

export default function LoginChoiceScreen({ navigation }) {
  return (
    <View style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <Text style={tw`text-2xl font-bold mb-8`}>Welcome to Stamply</Text>
      <TouchableOpacity
        style={tw`mb-6 px-8 py-4 bg-indigo-600 rounded-xl`}
        onPress={() => navigation.replace('HomeTabs')}
      >
        <Text style={tw`text-white text-lg font-semibold`}>Customer Login</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={tw`px-8 py-4 bg-emerald-600 rounded-xl`}
        onPress={() => navigation.replace('CafeTabs')}
      >
        <Text style={tw`text-white text-lg font-semibold`}>Cafe Login</Text>
      </TouchableOpacity>
    </View>
  );
}