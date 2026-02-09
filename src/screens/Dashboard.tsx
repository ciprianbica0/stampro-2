import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { SafeAreaView, ScrollView, View, Text } from "react-native";
import tw from "twrnc";

import AlmostThere from "../components/AlmostThere";
import AvatarButton from "../components/AvatarButton";
import LoyaltyCard from "../components/LoyaltyCard";
import { apiService } from "../services";
import type { Card } from "../types/Api";
import { HomeStackParamList } from "../types/navigation";

type DashboardProps = NativeStackScreenProps<HomeStackParamList, "Dashboard">;

export default function Dashboard({ navigation }: DashboardProps) {
  const [cards, setCards] = React.useState<Card[]>([]);

  const [user, setUser] = React.useState<{ username: string; id?: string }>({
    username: "",
  });

  // Home view shows the user's primary active card.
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
    loadData().catch((error) => {
      console.error("Dashboard initialization error:", error);
    });
  }, []);

  const firstName = React.useMemo(() => {
    const trimmed = user.username?.trim() ?? "";
    if (!trimmed) return "Guest";
    return trimmed.split(" ")[0];
  }, [user.username]);

  const progressItems = React.useMemo(() => {
    const fallbackItems = [
      {
        id: "fallback-1",
        title: "Free Latte - Cafe Nero",
        current: 2,
        total: 4,
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80",
      },
      {
        id: "fallback-2",
        title: "Pastry Reward - Starbucks",
        current: 3,
        total: 5,
        image:
          "https://images.unsplash.com/photo-1555507036-ab794f4afe5a?w=300&q=80",
      },
      {
        id: "fallback-3",
        title: "Special Drink - Costa Coffee",
        current: 1,
        total: 3,
        image:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&q=80",
      },
    ];

    const mapped = cards.slice(0, 3).map((card, index) => ({
      id: card.id,
      title: `Free Latte - ${card.businessName ?? card.brand ?? "Partner Cafe"}`,
      current: card.stamps,
      total: card.totalStamps,
      image: fallbackItems[index]?.image ?? fallbackItems[0].image,
    }));

    if (mapped.length === 3) {
      return mapped;
    }

    return [...mapped, ...fallbackItems.slice(mapped.length)];
  }, [cards]);

  return (
    <SafeAreaView style={tw`flex-1 bg-[#F2F0ED]`}>
      <ScrollView
        contentContainerStyle={tw`px-6 pt-6 pb-32`}
        showsVerticalScrollIndicator={false}
      >
        <View style={tw`flex-row w-full justify-between items-start mb-8`}>
          <View>
            <Text
              style={tw`text-[#216B5B] text-[44px] font-bold leading-[46px]`}
            >
              Stampro
            </Text>
            <Text
              style={tw`text-[#3F3A35] text-[20px] mt-1`}
            >{`Good Morning, ${firstName}`}</Text>
          </View>

          <AvatarButton
            source={require("../../assets/stampro-logo-min-no-bg.png")}
            initials={(user.username ?? "")
              .trim()
              .split(" ")[0]
              ?.slice(0, 2)
              .toUpperCase()}
            onPress={() => {
              navigation.navigate("Settings");
            }}
            size="md"
          />
        </View>

        <LoyaltyCard
          stamps={activeCard ? activeCard.stamps : 0}
          totalStamps={activeCard ? activeCard.totalStamps : 10}
          qrValue={user.id ?? "user-id-placeholder-123"}
          userName={user.username}
        />

        <AlmostThere
          items={progressItems}
          onSeeAll={() => {
            navigation.navigate("Offers");
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
