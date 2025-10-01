import React from "react";
import {
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  View,
  Text,
} from "react-native";
import tw from "twrnc";

import { ProgressBar } from "../components/ProgressBar";
import { apiService } from "../services";
import type { Card } from "../types/Api";

interface CardsScreenProps {
  navigation: {
    navigate: (
      route: string,
      params?: { screen: string; params: { cardId: string } },
    ) => void;
  };
}

export default function CardsScreen({ navigation }: CardsScreenProps) {
  const [cards, setCards] = React.useState<Card[]>([]);

  React.useEffect(() => {
    const loadCards = async (): Promise<void> => {
      try {
        const data = await apiService.getCards();
        setCards(data);
      } catch (error) {
        console.error("Error loading cards:", error);
      }
    };

    loadCards().catch(() => {});
  }, []);

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50 p-4`}>
      <FlatList
        data={cards}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={tw`mb-3 bg-white p-4 rounded-2xl shadow`}
            onPress={() => {
              navigation.navigate("HomeStack", {
                screen: "CardDetails",
                params: { cardId: item.id },
              });
            }}
          >
            <View style={tw`flex-row items-center justify-between`}>
              <Text style={tw`font-semibold text-gray-800`}>{item.brand}</Text>
              <Text style={tw`text-sm text-gray-500`}>{item.progress}%</Text>
            </View>
            <View style={tw`mt-3`}>
              <ProgressBar percent={item.progress} />
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
