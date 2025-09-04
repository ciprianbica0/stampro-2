import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { SafeAreaView, View, Text, TouchableOpacity } from "react-native";
import tw from "twrnc";

import { ProgressBar } from "../components/ProgressBar";
import { MOCK_CARDS } from "../data/mock";
import { HomeStackParamList } from "../types/navigation";

export default function CardDetails({
  route,
  navigation,
}: NativeStackScreenProps<HomeStackParamList, "CardDetails">) {
  const cardId = route.params?.cardId ?? MOCK_CARDS[0].id;
  const card = MOCK_CARDS.find((c) => c.id === cardId) ?? MOCK_CARDS[0];

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50 p-4`}>
      <View style={tw`bg-white p-4 rounded-2xl shadow`}>
        <Text style={tw`text-xl font-bold mb-2`}>{card.brand}</Text>
        <Text style={tw`text-sm text-gray-500 mb-4`}>
          {card.stamps}/{card.totalStamps} stamps
        </Text>
        <ProgressBar percent={card.progress} />
        <View style={tw`mt-4`}>
          <TouchableOpacity
            style={tw`bg-indigo-500 py-3 rounded-2xl items-center`}
            onPress={() => {
              navigation.navigate("Scan");
            }}
          >
            <Text style={tw`text-white font-semibold`}>Scan to stamp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
