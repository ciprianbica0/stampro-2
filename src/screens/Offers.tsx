import { FontAwesome5 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import Svg, { Circle, Path, G, Defs, LinearGradient, Stop } from "react-native-svg";
import tw from "twrnc";

import { apiService } from "../services";
import type { Offer } from "../types/Api";

const { width } = Dimensions.get("window");

// Mock Data to supplement API data until backend supports it
const MOCK_REWARDS = [
  {
    id: "r1",
    title: "Free Pastry",
    subtitle: "500 Points Reached",
    icon: "bread-slice", // FontAwesome5 name
    progress: 100,
    required: 500,
    current: 500,
    isClaimable: true,
  },
  {
    id: "r2",
    title: "Signature Latte",
    subtitle: "850 / 1000 Points",
    icon: "coffee",
    progress: 85,
    required: 1000,
    current: 850,
    isClaimable: false,
  },
  {
    id: "r3",
    title: "Premium Mug",
    subtitle: "850 / 2500 Points",
    icon: "mug-hot",
    progress: 34,
    required: 2500,
    current: 850,
    isClaimable: false,
  },
];

export default function OffersScreen() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [offers, setOffers] = useState<Offer[]>([]);
  const navigation = useNavigation();

  useEffect(() => {
    // In a real app, we'd fetch actual progress data here.
    // For now, we'll just check if API works but rely on design mocks for the UI as requested.
    const loadOffers = async () => {
      try {
        const offersData = await apiService.getOffers();
        setOffers(offersData);
      } catch (error) {
        console.warn("Error fetching offers:", error);
      }
    };
    void loadOffers();
  }, []);

  // Circular Progress Props
  const radius = 100;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.85; // 85%
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <ScrollView contentContainerStyle={tw`pb-10 pt-4`} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={tw`items-center mb-6`}>
          <Text style={tw`text-[#8D6E63] font-bold text-lg mb-1 opacity-80`}>Stampro.</Text>
          <Text style={tw`text-3xl font-bold text-black`}>Customer Rewards</Text>
        </View>

        {/* Circular Gauge Section */}
        <View style={tw`items-center justify-center mb-10`}>
          <View style={{ width: 260, height: 260 }}>
            <Svg width="100%" height="100%" viewBox="0 0 260 260">
              <Defs>
                <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0" stopColor="#D7A863" stopOpacity="1" />
                  <Stop offset="1" stopColor="#B48842" stopOpacity="1" />
                </LinearGradient>
              </Defs>

              {/* Background Circle Track */}
              <Circle
                cx="130"
                cy="130"
                r={radius}
                stroke="#F5EFE6"
                strokeWidth={strokeWidth}
                fill="none"
                strokeLinecap="round"
              // Rotate to start from bottom or adjust arc?
              // Design is a partial circle (open at bottom). 
              // Let's implement a standard circle for simplicity or use specific strokeDasharray for partial.
              // Implementation for 75% arc opening at bottom:
              />

              {/* Progress Circle (Partial) */}
              {/* 
                   We want an arc that starts from bottom-left and goes to bottom-right.
                   Usually rotate -225deg and show 75% of circle.
                */}
              <G rotation="-90" origin="130, 130">
                <Circle
                  cx="130"
                  cy="130"
                  r={radius}
                  stroke="url(#grad)" // Use gradient
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${circumference} ${circumference}`}
                  strokeDashoffset={strokeDashoffset}
                />
              </G>

              {/* Optional Checkmark badge on the ring - simulated with absolute view or SVG */}
              <Circle cx="210" cy="80" r="14" fill="#D7A863" stroke="white" strokeWidth="2" />
              <Path
                d="M205 80 L209 84 L215 76"
                stroke="white"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>

            {/* Centered Content in Gauge via Absolute View to avoid complex SVG text alignment */}
            <View style={tw`absolute inset-0 items-center justify-center`}>
              <FontAwesome5 name="seedling" size={40} color="#8D6E63" style={tw`mb-2`} />
              {/* Note: 'seedling' is a placeholder for the coffee bean. 'coffee' is a cup. */}
              <Text style={tw`text-3xl font-bold text-black`}>850 Points</Text>
              <Text style={tw`text-gray-500 text-xs mt-1 font-medium`}>Next Reward: 1000 Points</Text>
            </View>
          </View>
        </View>

        {/* Your Journey Section */}
        <View style={tw`px-6`}>
          <Text style={tw`text-xl font-bold text-black mb-4`}>Your Journey</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={tw`pb-4 pr-4`}
          >
            {MOCK_REWARDS.map((item, index) => (
              <View
                key={item.id}
                style={[
                  tw`bg-white rounded-2xl p-5 mr-4 w-40 items-center border border-gray-50`,
                  {
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.05,
                    shadowRadius: 10,
                    elevation: 3
                  }
                ]}
              >
                {/* Icon */}
                <View style={tw`h-16 mb-2 items-center justify-center`}>
                  <FontAwesome5
                    name={item.icon}
                    size={40}
                    color={item.isClaimable ? "#D7A863" : "#C7B299"}
                  />
                </View>

                {/* Text Info */}
                <Text style={tw`text-center font-bold text-black text-sm mb-1`}>{item.title}</Text>
                <Text style={tw`text-center text-xs text-gray-500 mb-3 leading-4`}>{item.subtitle}</Text>

                {/* Progress Bar Container */}
                <View style={tw`w-full bg-[#F5EFE6] h-3 rounded-full overflow-hidden relative`}>
                  <View
                    style={[
                      tw`h-full rounded-full`,
                      { width: `${item.progress}%`, backgroundColor: "#C79A57" }
                    ]}
                  />
                </View>

                {/* Completion Checkmark Badge */}
                {item.isClaimable && (
                  <View style={tw`absolute bottom-4 right-3 bg-[#D7A863] rounded-full p-1 border-2 border-white`}>
                    <FontAwesome5 name="check" size={8} color="white" />
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Bottom Action Button */}
        <View style={tw`px-6 mt-6`}>
          <TouchableOpacity
            style={tw`w-full py-4 rounded-xl border border-[#E6D4B9] bg-[#FDF8F2] items-center justify-center shadow-sm`}
            onPress={() => console.log("View All Rewards")}
          >
            <Text style={tw`text-[#5D4037] font-bold text-base`}>View All Rewards</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
