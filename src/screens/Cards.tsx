import React from "react";
import {
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  View,
  Text,
  Image,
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

    loadCards().catch(() => { });
  }, []);

  const renderCard = ({ item }: { item: Card }) => {
    const businessName = item.businessName ?? item.brand;
    const brandColor = item.brandColor ?? "#4f46e5";
    const nearGoal = item.progress >= 90;

    return (
      <TouchableOpacity
        style={tw`mb-4 bg-white rounded-3xl shadow-lg overflow-hidden`}
        onPress={() => {
          navigation.navigate("Dashboard", {
            screen: "CardDetails",
            params: { cardId: item.id },
          });
        }}
      >
        {/* Brand Color Accent */}
        <View style={[tw`h-2 w-full`, { backgroundColor: brandColor }]} />

        <View style={tw`p-4`}>
          {/* Business Identity */}
          <View style={tw`flex-row items-center mb-4`}>
            {/* Logo/Avatar */}
            <View
              style={[
                tw`w-16 h-16 rounded-2xl items-center justify-center mr-4 shadow`,
                { backgroundColor: item.logo ? "#f9fafb" : brandColor },
              ]}
            >
              {item.logo ? (
                <Image
                  source={{ uri: item.logo }}
                  style={tw`w-full h-full rounded-2xl`}
                  resizeMode="cover"
                />
              ) : (
                <Text style={tw`text-2xl font-bold text-white`}>
                  {businessName.substring(0, 1).toUpperCase()}
                </Text>
              )}
            </View>

            {/* Business Info */}
            <View style={tw`flex-1`}>
              <View style={tw`flex-row items-start justify-between`}>
                <View style={tw`flex-1 mr-2`}>
                  <Text
                    style={tw`text-lg font-bold text-gray-900 mb-0.5`}
                    numberOfLines={1}
                  >
                    {businessName}
                  </Text>
                  {item.location ? (
                    <Text style={tw`text-xs text-gray-500`} numberOfLines={1}>
                      📍 {item.location}
                    </Text>
                  ) : null}
                </View>

                {nearGoal ? (
                  <View style={tw`bg-yellow-100 px-2.5 py-1 rounded-full`}>
                    <Text style={tw`text-xs font-semibold text-yellow-800`}>
                      🎯 Almost!
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>

          {/* Progress Section */}
          <View style={tw`mb-3`}>
            <View style={tw`flex-row items-center justify-between mb-2`}>
              <Text style={tw`text-sm font-medium text-gray-700`}>
                {item.stamps} of {item.totalStamps} stamps
              </Text>
              <Text style={tw`text-sm font-semibold text-gray-900`}>
                {item.progress}%
              </Text>
            </View>
            <ProgressBar percent={item.progress} />
          </View>

          {/* Stamp Icons Preview */}
          <View style={tw`flex-row items-center`}>
            {Array.from({ length: Math.min(item.totalStamps, 8) }, (_, i) => (
              <Text
                key={i}
                style={tw`${i < item.stamps ? "text-yellow-500" : "text-gray-300"} text-lg mr-1`}
              >
                {i < item.stamps ? "★" : "☆"}
              </Text>
            ))}
            {item.totalStamps > 8 ? (
              <Text style={tw`text-xs text-gray-400 ml-1`}>
                +{item.totalStamps - 8}
              </Text>
            ) : null}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50 p-4`}>
      <Text style={tw`text-2xl font-bold text-gray-900 mb-4`}>
        Your Loyalty Cards
      </Text>
      <FlatList
        data={cards}
        keyExtractor={(c) => c.id}
        renderItem={renderCard}
      />
    </SafeAreaView>
  );
}
