import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import tw from "twrnc";

import BackendStatusBanner from "../components/BackendStatusBanner";
import HeroLoyaltyCard from "../components/HeroLoyaltyCard";
import { ProgressBar } from "../components/ProgressBar";
import { apiService } from "../services";
import type { Card, Offer, User } from "../types/Api";
import { HomeStackParamList } from "../types/navigation";

type DashboardProps = NativeStackScreenProps<HomeStackParamList, "Dashboard">;

export default function Dashboard({ navigation }: DashboardProps) {
  const [cards, setCards] = React.useState<Card[]>([]);
  const [offers, setOffers] = React.useState<Offer[]>([]);
  const [user, setUser] = React.useState<User>({
    username: "",
    type: "customer",
  });
  const streak = 6; // mock

  React.useEffect(() => {
    const loadData = async (): Promise<void> => {
      try {
        // Load data with proper error handling and type safety
        const cardsData = await apiService.getCards();
        const offersData = await apiService.getOffers();
        const userData = await apiService.getUser();

        setCards(cardsData);
        setOffers(offersData);
        setUser(userData);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        // Set default values on error
        setCards([]);
        setOffers([]);
        setUser({ username: "Guest", type: "customer" });
      }
    };

    loadData().catch(() => {});
  }, []);

  const activeCards = cards.filter((c) => c.progress > 0).length;
  const bestProgress =
    cards.length > 0 ? Math.max(...cards.map((c) => c.progress)) : 0;

  const renderOffer = ({ item }: { item: Offer }) => (
    <View style={tw`w-56 mr-3 bg-white rounded-2xl overflow-hidden shadow`}>
      <Image source={{ uri: item.image ?? "" }} style={tw`h-28 w-full`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-semibold text-gray-800`}>{item.title}</Text>
        <Text style={tw`text-xs text-gray-500 mt-1`}>
          {item.subtitle ?? ""}
        </Text>
      </View>
    </View>
  );

  /**
   * Renders a single loyalty card with prominent business branding
   * Design Pattern: Component composition with visual hierarchy
   * - Logo/Avatar takes visual priority (left side)
   * - Business name is primary text element
   * - Location provides context
   * - Progress visualization is secondary but clear
   */
  const renderCard = ({ item }: { item: Card }) => {
    const nearGoal = item.progress >= 90;
    const businessName = item.businessName ?? item.brand;
    const brandColor = item.brandColor ?? "#4f46e5"; // Default indigo

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("CardDetails", { cardId: item.id });
        }}
        style={tw`mb-4 bg-white rounded-3xl shadow-lg overflow-hidden`}
      >
        {/* Business Branding Header with colored accent */}
        <View style={[tw`h-2 w-full`, { backgroundColor: brandColor }]} />

        <View style={tw`p-4`}>
          {/* Business Identity Section */}
          <View style={tw`flex-row items-center mb-4`}>
            {/* Business Logo/Avatar - Most prominent visual element */}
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

          {/* Stamp Collection Visualization */}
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

  const [flipped, setFlipped] = React.useState(false);

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <ScrollView contentContainerStyle={tw`p-4`}>
        {/* Backend health status */}
        <BackendStatusBanner />

        {/* Hero loyalty card replaces the header + Stats */}
        <HeroLoyaltyCard
          username={user.username}
          active={activeCards}
          best={bestProgress}
          streak={streak}
          flipped={flipped}
          onFlip={() => {
            setFlipped((v) => !v);
          }}
        />

        <View style={tw`mb-4`}>
          <View style={tw`flex-row items-center justify-between mb-2`}>
            <Text style={tw`text-base font-semibold text-gray-800`}>
              Offers
            </Text>
            <Text style={tw`text-xs text-indigo-500`}>See all</Text>
          </View>
          <FlatList
            data={offers}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderOffer}
            keyExtractor={(o) => o.id}
          />
        </View>

        <View>
          <Text style={tw`text-base font-semibold text-gray-800 mb-3`}>
            Your Cards
          </Text>
          <FlatList
            data={cards}
            renderItem={renderCard}
            keyExtractor={(c) => c.id}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
