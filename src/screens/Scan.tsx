import React from 'react';
import { SafeAreaView, View, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import tw from 'twrnc';

export default function ScanScreen() {
  return (
    <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}> 
        <Ionicons name="scan-outline" size={48} color="#4f46e5" />
        <Text style={tw`text-lg font-semibold mt-3`}>Scan</Text>
        <Text style={tw`text-sm text-gray-500 mt-2`}>Camera scanner placeholder — integrate Expo Camera here.</Text>
      </View>
    </SafeAreaView>
  );
}
