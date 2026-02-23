import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import tw from "twrnc";

import { apiService } from "../services";

export default function CreateOfferScreen() {
  const [title, setTitle] = useState("");
  const [stamps, setStamps] = useState(5);
  const [imageUrl, setImageUrl] = useState("");
  const navigation = useNavigation();

  const handleCreate = async () => {
    try {
      await apiService.createOffer({ title, stamps, image: imageUrl || undefined });
      navigation.goBack();
    } catch (error) {
      console.error("Error creating offer:", error);
    }
  };

  return (
    <View style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <Text style={tw`text-2xl font-bold mb-6`}>Create Offer</Text>
      <TextInput
        style={tw`w-10/12 bg-white rounded-xl p-4 mb-4 text-lg shadow`}
        placeholder="Offer title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={tw`w-10/12 bg-white rounded-xl p-4 mb-4 text-sm shadow`}
        placeholder="Photo URL (optional)"
        value={imageUrl}
        onChangeText={setImageUrl}
      />

      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={{ width: 260, height: 160, borderRadius: 12, marginBottom: 10 }}
        />
      ) : null}

      <View style={tw`w-10/12 mb-6 items-center`}>
        <Text style={tw`text-lg mb-2`}>Stamps needed: {stamps}</Text>
        <View style={tw`flex-row mb-2 flex-wrap`}>
          {Array.from({ length: stamps }, (_, i) => (
            <Text key={i} style={tw`text-yellow-500 text-xl`}>
              ★
            </Text>
          ))}
        </View>
        <View style={tw`flex-row items-center justify-center mt-2`}>
          <TouchableOpacity
            style={tw`bg-gray-200 px-4 py-2 rounded-l`}
            onPress={() => {
              setStamps(Math.max(1, stamps - 1));
            }}
          >
            <Text style={tw`text-lg`}>-</Text>
          </TouchableOpacity>
          <Text style={tw`px-4`}>{stamps}</Text>
          <TouchableOpacity
            style={tw`bg-gray-200 px-4 py-2 rounded-r`}
            onPress={() => {
              setStamps(Math.min(20, stamps + 1));
            }}
          >
            <Text style={tw`text-lg`}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        style={tw`bg-emerald-600 px-8 py-4 rounded-xl`}
        onPress={() => {
          handleCreate().catch(console.error);
        }}
        disabled={!title}
      >
        <Text style={tw`text-white text-lg font-semibold`}>Create Offer</Text>
      </TouchableOpacity>
    </View>
  );
}
