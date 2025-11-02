import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";
import tw from "twrnc";

import { ProgressBar } from "../components/ProgressBar";
import { supabaseCardsService } from "../services";
import type { Card } from "../types/Api";
import { HomeStackParamList } from "../types/navigation";

type HistoryProps = NativeStackScreenProps<HomeStackParamList, "History">;

export default function History({ navigation }: HistoryProps) {
  const [completedCards, setCompletedCards] = React.useState<Card[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadCompletedCards = async (): Promise<void> => {
      try {
        const allCards = await supabaseCardsService.getCards();
        // Filter for completed cards (100% progress or stamps === totalStamps)
        const completed = allCards.filter(
          (card) => card.progress >= 100 || card.stamps >= card.totalStamps,
        );
        setCompletedCards(completed);
      } catch (error) {
        console.error("Error loading completed cards:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCompletedCards().catch(() => {});
  }, []);

  if (loading) {
    return (
      <SafeAreaView
        style={tw`flex-1 bg-gray-50 p-4 items-center justify-center`}
      >
        <Text style={tw`text-gray-500`}>Loading history...</Text>
      </SafeAreaView>
    );
  }

  if (completedCards.length === 0) {
    return (
      <SafeAreaView style={tw`flex-1 bg-gray-50`}>
        <ScrollView contentContainerStyle={tw`p-4`}>
          <Text style={tw`text-2xl font-bold text-gray-900 mb-2`}>
            Rewards History
          </Text>
          <Text style={tw`text-sm text-gray-500 mb-6`}>
            Your completed loyalty cards
          </Text>

          <View style={tw`items-center justify-center py-16`}>
            <Text style={tw`text-6xl mb-4`}>🎁</Text>
            <Text style={tw`text-lg font-semibold text-gray-900 mb-2`}>
              No Completed Rewards Yet
            </Text>
            <Text style={tw`text-sm text-gray-500 text-center px-8`}>
              Keep collecting stamps! Completed cards will appear here.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <ScrollView contentContainerStyle={tw`p-4`}>
        <Text style={tw`text-2xl font-bold text-gray-900 mb-2`}>
          Rewards History
        </Text>
        <Text style={tw`text-sm text-gray-500 mb-6`}>
          {completedCards.length} completed reward
          {completedCards.length !== 1 ? "s" : ""}
        </Text>

        {completedCards.map((card) => {
          const businessName = card.businessName ?? card.brand;
          const brandColor = card.brandColor ?? "#4f46e5";

          return (
            <TouchableOpacity
              key={card.id}
              onPress={() => {
                navigation.navigate("CardDetails", { cardId: card.id });
              }}
              style={tw`mb-4 bg-white rounded-3xl shadow-lg overflow-hidden`}
            >
              {/* Completed Badge Ribbon */}
              <View style={tw`relative`}>
                <View
                  style={[tw`h-2 w-full`, { backgroundColor: brandColor }]}
                />
                <View
                  style={tw`absolute top-0 right-0 bg-green-500 px-3 py-1 rounded-bl-xl`}
                >
                  <Text style={tw`text-xs font-bold text-white`}>
                    ✓ COMPLETED
                  </Text>
                </View>
              </View>

              <View style={tw`p-4`}>
                {/* Business Identity */}
                <View style={tw`flex-row items-center mb-4`}>
                  {/* Logo/Avatar */}
                  <View
                    style={[
                      tw`w-16 h-16 rounded-2xl items-center justify-center mr-4 shadow`,
                      { backgroundColor: card.logo ? "#f9fafb" : brandColor },
                    ]}
                  >
                    {card.logo ? (
                      <Image
                        source={{ uri: card.logo }}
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
                    <Text
                      style={tw`text-lg font-bold text-gray-900 mb-0.5`}
                      numberOfLines={1}
                    >
                      {businessName}
                    </Text>
                    {card.location ? (
                      <Text style={tw`text-xs text-gray-500`} numberOfLines={1}>
                        📍 {card.location}
                      </Text>
                    ) : null}
                    <View
                      style={tw`bg-green-50 px-2 py-1 rounded-full mt-1 self-start`}
                    >
                      <Text style={tw`text-xs font-semibold text-green-700`}>
                        🎉 Reward Unlocked!
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Progress - All Stamps Filled */}
                <View style={tw`mb-3`}>
                  <View style={tw`flex-row items-center justify-between mb-2`}>
                    <Text style={tw`text-sm font-medium text-gray-700`}>
                      {card.stamps} of {card.totalStamps} stamps
                    </Text>
                    <Text style={tw`text-sm font-semibold text-green-600`}>
                      100%
                    </Text>
                  </View>
                  <ProgressBar percent={100} />
                </View>

                {/* All Stars Filled */}
                <View style={tw`flex-row items-center`}>
                  {Array.from(
                    { length: Math.min(card.totalStamps, 8) },
                    (_, i) => (
                      <Text key={i} style={tw`text-yellow-500 text-lg mr-1`}>
                        ★
                      </Text>
                    ),
                  )}
                  {card.totalStamps > 8 ? (
                    <Text style={tw`text-xs text-gray-400 ml-1`}>
                      +{card.totalStamps - 8}
                    </Text>
                  ) : null}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
