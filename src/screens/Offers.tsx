import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import tw from "twrnc";

import { apiService } from "../services";
import type { Card } from "../types/Api";

type Milestone = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof FontAwesome5.glyphMap;
  state: "ready" | "progress" | "locked";
  current?: number;
  target?: number;
};

export default function OffersScreen() {
  const navigation = useNavigation();
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const loadCards = async () => {
      try {
        const cardsData = await apiService.getCards();
        setCards(cardsData);
      } catch (error) {
        console.warn("Rewards load error:", error);
      }
    };
    loadCards().catch(() => {});
  }, []);

  const activeCard = cards[0];
  const stamps = activeCard?.stamps ?? 7;
  const totalStamps = activeCard?.totalStamps ?? 10;
  const remaining = Math.max(0, totalStamps - stamps);
  const progress = Math.min(1, Math.max(0, stamps / totalStamps));

  const milestones = useMemo<Milestone[]>(
    () => [
      {
        id: "m1",
        title: "Free Espresso Shot",
        subtitle: "Ready to redeem!",
        icon: "mug-hot",
        state: "ready",
      },
      {
        id: "m2",
        title: "50% off Pastry",
        subtitle: "150/200",
        icon: "cookie-bite",
        state: "progress",
        current: 150,
        target: 200,
      },
      {
        id: "m3",
        title: "Free 1lb House Blend",
        subtitle: "Reach 500 points to unlock",
        icon: "shopping-bag",
        state: "locked",
      },
    ],
    [],
  );

  const radius = 106;
  const strokeWidth = 22;
  const circumference = 2 * Math.PI * radius;
  const arcRatio = 0.88;
  const arcLength = circumference * arcRatio;
  const progressOffset = arcLength * (1 - progress);

  return (
    <SafeAreaView style={tw`flex-1 bg-[#F2F0ED]`}>
      <ScrollView
        contentContainerStyle={tw`px-6 pt-5 pb-44`}
        showsVerticalScrollIndicator={false}
      >
        <View style={tw`flex-row items-center justify-between`}>
          <TouchableOpacity
            style={tw`w-10 h-10 items-center justify-center`}
            onPress={() => {
              navigation.navigate("Home" as never);
            }}
          >
            <Ionicons name="arrow-back" size={34} color="#0E1832" />
          </TouchableOpacity>
          <Text style={tw`text-[#0E1832] font-bold text-[24px]`}>
            My Rewards
          </Text>
          <TouchableOpacity
            style={tw`w-10 h-10 items-center justify-center`}
            onPress={() => {
              navigation.navigate(
                "Home" as never,
                { screen: "History" } as never,
              );
            }}
          >
            <Ionicons name="time-outline" size={32} color="#0E1832" />
          </TouchableOpacity>
        </View>

        <View style={tw`items-center mt-10`}>
          <View style={{ width: 280, height: 280 }}>
            <Svg width="280" height="280" viewBox="0 0 280 280">
              <G rotation="-112" origin="140, 140">
                <Circle
                  cx="140"
                  cy="140"
                  r={radius}
                  stroke="#DDE3EA"
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${arcLength} ${circumference}`}
                />
                <Circle
                  cx="140"
                  cy="140"
                  r={radius}
                  stroke="#237763"
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${arcLength} ${circumference}`}
                  strokeDashoffset={progressOffset}
                />
              </G>
            </Svg>

            <View style={tw`absolute inset-0 items-center justify-center`}>
              <View style={tw`flex-row items-end`}>
                <Text
                  style={tw`text-[#0E1832] text-[74px] font-bold leading-[74px]`}
                >
                  {stamps}
                </Text>
                <Text
                  style={tw`text-[#90A0B8] text-[58px] leading-[64px]`}
                >{`/${totalStamps}`}</Text>
              </View>
              <Text style={tw`text-[#B07A41] text-[17px] tracking-[3px] mt-2`}>
                BEANS
              </Text>
            </View>
          </View>

          <Text style={tw`text-[#0E1832] text-[56px] font-bold mt-4`}>
            Almost there!
          </Text>
          <Text style={tw`text-[#657A98] text-[20px] mt-1 text-center`}>
            {`Collect ${remaining} more beans for a free Latte`}
          </Text>
        </View>

        <Text style={tw`text-[#0E1832] text-[46px] font-bold mt-12 mb-5`}>
          Your Milestones
        </Text>

        {milestones.map((item) => {
          const isReady = item.state === "ready";
          const isProgress = item.state === "progress";
          const isLocked = item.state === "locked";
          const cardMuted = isLocked ? "#6B7280" : "#0E1832";
          const subMuted = isReady
            ? "#237763"
            : isLocked
              ? "#AFB7C3"
              : "#7B8BA3";
          const progressPct =
            isProgress && item.current && item.target
              ? Math.min(1, item.current / item.target)
              : 0;

          return (
            <View
              key={item.id}
              style={[
                tw`rounded-[22px] px-5 py-5 mb-4 flex-row items-center`,
                { backgroundColor: "#FAFBFC" },
              ]}
            >
              <View
                style={[
                  tw`w-22 h-22 rounded-[18px] items-center justify-center mr-4`,
                  { backgroundColor: isLocked ? "#F4F6F8" : "#F4EFE8" },
                ]}
              >
                <FontAwesome5
                  name={item.icon}
                  size={30}
                  color={isLocked ? "#CFD6DF" : "#B07A41"}
                />
              </View>

              <View style={tw`flex-1`}>
                <Text
                  numberOfLines={1}
                  style={[tw`text-[24px] font-bold`, { color: cardMuted }]}
                >
                  {item.title}
                </Text>
                {isProgress ? (
                  <View style={tw`mt-2`}>
                    <View
                      style={tw`h-3 rounded-full bg-[#E5EAF0] overflow-hidden`}
                    >
                      <View
                        style={[
                          tw`h-3 rounded-full`,
                          {
                            width: `${progressPct * 100}%`,
                            backgroundColor: "#78A9A0",
                          },
                        ]}
                      />
                    </View>
                    <Text
                      style={tw`text-right text-[14px] text-[#7B8BA3] mt-1`}
                    >
                      {item.subtitle}
                    </Text>
                  </View>
                ) : (
                  <Text style={[tw`text-[15px] mt-1`, { color: subMuted }]}>
                    {item.subtitle}
                  </Text>
                )}
              </View>

              {isReady ? (
                <TouchableOpacity
                  style={[
                    tw`ml-3 rounded-[18px] px-6 py-4`,
                    {
                      backgroundColor: "#237763",
                      shadowColor: "#0F3D33",
                      shadowOffset: { width: 0, height: 6 },
                      shadowOpacity: 0.15,
                      shadowRadius: 10,
                      elevation: 3,
                    },
                  ]}
                >
                  <Text style={tw`text-white font-semibold text-[17px]`}>
                    Redeem
                  </Text>
                </TouchableOpacity>
              ) : (
                <Ionicons
                  name="lock-closed"
                  size={22}
                  color={isLocked ? "#CFD6DF" : "#BFC9D8"}
                  style={tw`ml-3`}
                />
              )}
            </View>
          );
        })}
      </ScrollView>

      <View style={tw`absolute bottom-8 left-0 right-0 items-center`}>
        <TouchableOpacity
          style={[
            tw`rounded-full px-10 py-6 flex-row items-center`,
            {
              backgroundColor: "#237763",
              shadowColor: "#0F3D33",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.25,
              shadowRadius: 14,
              elevation: 8,
            },
          ]}
          onPress={() => {
            navigation.navigate("Home" as never, { screen: "Scan" } as never);
          }}
        >
          <FontAwesome5
            name="qrcode"
            size={28}
            color="#EAF5F1"
            style={tw`mr-4`}
          />
          <Text style={tw`text-[#EAF5F1] font-bold text-[21px]`}>
            Scan to Earn
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
