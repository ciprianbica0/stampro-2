import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import tw from "twrnc";

import { ProgressBar } from "../components/ProgressBar";
import { supabaseCardsService } from "../services";
import type { Card } from "../types/Api";
import { HomeStackParamList } from "../types/navigation";

export default function CardDetails({
  route,
  navigation,
}: NativeStackScreenProps<HomeStackParamList, "CardDetails">) {
  const cardId = route.params?.cardId;
  const [card, setCard] = React.useState<Card | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadCard = async (): Promise<void> => {
      try {
        if (cardId) {
          const data = await supabaseCardsService.getCardById(cardId);
          setCard(data);
        } else {
          const allCards = await supabaseCardsService.getCards();
          setCard(allCards[0] ?? null);
        }
      } catch (error) {
        console.error("Error loading card:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCard().catch(() => {});
  }, [cardId]);

  if (loading) {
    return (
      <SafeAreaView
        style={tw`flex-1 bg-gray-50 p-4 items-center justify-center`}
      >
        <Text style={tw`text-gray-500`}>Loading...</Text>
      </SafeAreaView>
    );
  }

  if (!card) {
    return (
      <SafeAreaView
        style={tw`flex-1 bg-gray-50 p-4 items-center justify-center`}
      >
        <Text style={tw`text-gray-500`}>Card not found</Text>
        <TouchableOpacity
          style={tw`mt-4 bg-indigo-500 px-6 py-3 rounded-xl`}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Text style={tw`text-white font-semibold`}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const businessName = card.businessName ?? card.brand;
  const brandColor = card.brandColor ?? "#4f46e5";
  const nearGoal = card.progress >= 90;
  const stampsRemaining = card.totalStamps - card.stamps;

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <ScrollView contentContainerStyle={tw`p-4`}>
        {/* Hero Card Section */}
        <View style={tw`bg-white rounded-3xl shadow-lg overflow-hidden mb-6`}>
          {/* Brand Color Accent */}
          <View style={[tw`h-3 w-full`, { backgroundColor: brandColor }]} />

          <View style={tw`p-6`}>
            {/* Business Identity */}
            <View style={tw`items-center mb-6`}>
              {/* Large Logo/Avatar */}
              <View
                style={[
                  tw`w-24 h-24 rounded-3xl items-center justify-center mb-4 shadow-md`,
                  { backgroundColor: card.logo ? "#f9fafb" : brandColor },
                ]}
              >
                {card.logo ? (
                  <Image
                    source={{ uri: card.logo }}
                    style={tw`w-full h-full rounded-3xl`}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={tw`text-4xl font-bold text-white`}>
                    {businessName.substring(0, 1).toUpperCase()}
                  </Text>
                )}
              </View>

              {/* Business Name */}
              <Text style={tw`text-2xl font-bold text-gray-900 text-center`}>
                {businessName}
              </Text>

              {/* Location */}
              {card.location ? (
                <Text style={tw`text-sm text-gray-500 mt-1`}>
                  📍 {card.location}
                </Text>
              ) : null}

              {/* Status Badge */}
              {nearGoal ? (
                <View style={tw`bg-yellow-100 px-4 py-2 rounded-full mt-3`}>
                  <Text style={tw`text-sm font-semibold text-yellow-800`}>
                    🎯 Almost there! Only {stampsRemaining} more stamp
                    {stampsRemaining !== 1 ? "s" : ""}
                  </Text>
                </View>
              ) : (
                <View style={tw`bg-indigo-50 px-4 py-2 rounded-full mt-3`}>
                  <Text style={tw`text-sm font-medium text-indigo-800`}>
                    {stampsRemaining} stamps until reward
                  </Text>
                </View>
              )}
            </View>

            {/* Progress Section */}
            <View style={tw`mb-6`}>
              <View style={tw`flex-row items-center justify-between mb-3`}>
                <Text style={tw`text-base font-semibold text-gray-700`}>
                  Your Progress
                </Text>
                <Text style={tw`text-2xl font-bold text-gray-900`}>
                  {card.progress}%
                </Text>
              </View>

              <ProgressBar percent={card.progress} />

              <View style={tw`flex-row items-center justify-between mt-2`}>
                <Text style={tw`text-sm text-gray-600`}>
                  {card.stamps} collected
                </Text>
                <Text style={tw`text-sm text-gray-600`}>
                  {card.totalStamps} total
                </Text>
              </View>
            </View>

            {/* Stamp Grid Visualization */}
            <View style={tw`mb-6`}>
              <Text style={tw`text-base font-semibold text-gray-700 mb-3`}>
                Stamp Collection
              </Text>
              <View style={tw`flex-row flex-wrap`}>
                {Array.from({ length: card.totalStamps }, (_, i) => (
                  <View
                    key={i}
                    style={[
                      tw`w-12 h-12 rounded-xl items-center justify-center m-1`,
                      {
                        backgroundColor:
                          i < card.stamps ? brandColor : "#f3f4f6",
                      },
                    ]}
                  >
                    <Text
                      style={tw`${i < card.stamps ? "text-white" : "text-gray-400"} text-2xl`}
                    >
                      {i < card.stamps ? "★" : "☆"}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity
              style={[
                tw`py-4 rounded-2xl items-center shadow-md`,
                { backgroundColor: brandColor },
              ]}
              onPress={() => {
                navigation.navigate("Scan");
              }}
            >
              <Text style={tw`text-white text-lg font-bold`}>
                📷 Scan to Earn Stamp
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Cards */}
        <View style={tw`flex-row mb-4`}>
          <View style={tw`flex-1 bg-white rounded-2xl p-4 mr-2 shadow`}>
            <Text style={tw`text-xs text-gray-500 mb-1`}>Total Visits</Text>
            <Text style={tw`text-2xl font-bold text-gray-900`}>
              {card.stamps}
            </Text>
          </View>
          <View style={tw`flex-1 bg-white rounded-2xl p-4 ml-2 shadow`}>
            <Text style={tw`text-xs text-gray-500 mb-1`}>To Goal</Text>
            <Text style={tw`text-2xl font-bold text-gray-900`}>
              {stampsRemaining}
            </Text>
          </View>
        </View>

        {/* Reward Info */}
        <View style={tw`bg-gradient-to-r bg-indigo-50 rounded-2xl p-5 shadow`}>
          <Text style={tw`text-base font-semibold text-gray-900 mb-2`}>
            🎁 Your Reward
          </Text>
          <Text style={tw`text-sm text-gray-600 leading-5`}>
            Complete {card.totalStamps} stamps to unlock your free reward at{" "}
            {businessName}!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
