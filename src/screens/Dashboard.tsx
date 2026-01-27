import { FontAwesome5 } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import tw from "twrnc";

import LoyaltyCard from "../components/LoyaltyCard";
import { apiService } from "../services";
import type { Card } from "../types/Api";
import { HomeStackParamList } from "../types/navigation";

type DashboardProps = NativeStackScreenProps<HomeStackParamList, "Dashboard">;

export default function Dashboard({ navigation }: DashboardProps) {
  const [cards, setCards] = React.useState<Card[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [user, setUser] = React.useState<{ username: string; id?: string }>({
    username: "Guest",
  });

  // Design assumes one primary card for the circular view.
  // We'll use the first active card or a dummy if none.
  const activeCard = cards.length > 0 ? cards[0] : null;

  React.useEffect(() => {
    const loadData = async () => {
      try {
        const [cardsData, userData] = await Promise.all([
          apiService.getCards(),
          apiService.getUser(),
        ]);
        setCards(cardsData);
        setUser(userData);
      } catch (error) {
        console.error("Dashboard data load error:", error);
      }
    };
    loadData();
  }, []);

  return (
    <SafeAreaView style={tw`flex-1 bg-[#FDF8F2]`}>
      <ScrollView contentContainerStyle={tw`p-6 pb-20 items-center`}>
        {/* Header */}
        <View style={tw`flex-row w-full justify-between items-center mb-6`}>
          <View style={tw`w-8`} />
          <Text style={tw`text-xl font-bold text-[#3E2723]`}>Customer Home</Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Settings");
            }}
          >
            <FontAwesome5 name="user-circle" size={28} color="#8D6E63" />
          </TouchableOpacity>
        </View>

        {/* Loyalty Card (Flip functionality) - Replaces the old QR Code Card */}
        <LoyaltyCard
          stamps={activeCard ? activeCard.stamps : 0}
          totalStamps={activeCard ? activeCard.totalStamps : 10}
          qrValue={user.id || "user-id-placeholder-123"}
          userName={user.username}
        />

        {/* Circular Progress Section 
             Note: Since the card now shows the stamps, this section might be redundant.
             However, keeping it for now in case the user wants the large indicator as well,
             or we can remove it if it feels cluttered.
        */}
        <View style={tw`items-center mb-8`}>
          <View
            style={tw`items-center justify-center w-40 h-40 border-8 border-[#D97706] rounded-full bg-white shadow-sm mb-4`}
          >
            <Text style={tw`text-4xl font-bold text-[#3E2723]`}>
              {`${activeCard ? activeCard.stamps : 0}/${activeCard ? activeCard.totalStamps : 10}`}
            </Text>
            <Text style={tw`text-sm text-[#5D4037] font-medium`}>Stamps</Text>
          </View>
          <Text style={tw`text-[#3E2723] text-base mb-1`}>
            {`Next Reward: ${activeCard ? "Free Drink" : "Start collecting!"}`}
          </Text>
        </View>

        {/* View Rewards Button */}
        <TouchableOpacity
          style={tw`w-full bg-[#A1887F] py-4 rounded-2xl flex-row items-center justify-center mb-8 shadow-sm`}
          onPress={() => {
            navigation.navigate("Offers");
          }}
        >
          <FontAwesome5 name="mug-hot" size={20} color="white" style={tw`mr-3`} />
          <Text style={tw`text-white font-bold text-lg`}>View Rewards</Text>
        </TouchableOpacity>

        {/* Bottom Actions Grid */}
        <View style={tw`flex-row w-full justify-between gap-4`}>
          {/* Find a Cafe */}
          <TouchableOpacity
            style={tw`flex-1 bg-[#EFEBE9] rounded-2xl p-6 items-center justify-center h-32`}
            onPress={() => {
              alert("Map feature coming soon!");
            }}
          >
            <FontAwesome5
              name="map-marker-alt"
              size={28}
              color="#3E2723"
              style={tw`mb-2`}
            />
            <Text style={tw`text-[#3E2723] font-semibold text-center`}>Find a Cafe</Text>
          </TouchableOpacity>

          {/* Transaction History */}
          <TouchableOpacity
            style={tw`flex-1 bg-[#EFEBE9] rounded-2xl p-6 items-center justify-center h-32`}
            onPress={() => {
              navigation.navigate("History");
            }}
          >
            <FontAwesome5
              name="clock"
              size={28}
              color="#3E2723"
              style={tw`mb-2`}
            />
            <Text style={tw`text-[#3E2723] font-semibold text-center`}>{"Transaction\nHistory"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
