import { FontAwesome5 } from "@expo/vector-icons";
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

import LoyaltyCard from "../components/LoyaltyCard";
import { apiService } from "../services";
import type { Card } from "../types/Api";
import { HomeStackParamList } from "../types/navigation";

type DashboardProps = NativeStackScreenProps<HomeStackParamList, "Dashboard">;

export default function Dashboard({ navigation }: DashboardProps) {
  const [cards, setCards] = React.useState<Card[]>([]);

  const [user, setUser] = React.useState<{ username: string; id?: string }>({
    username: "Andrei",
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

          <TouchableOpacity
            style={[
              tw`w-[56px] h-[56px] rounded-full items-center justify-center`,
              {
                backgroundColor: "#F7AF85",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
                elevation: 3,
              },
            ]}
            onPress={() => {
              navigation.navigate("Settings");
            }}
          >
            <Image
              source={require("../../assets/stampro-logo-min-no-bg.png")}
              style={tw`w-8 h-8`}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <LoyaltyCard
          stamps={activeCard ? activeCard.stamps : 0}
          totalStamps={activeCard ? activeCard.totalStamps : 10}
          qrValue={user.id ?? "user-id-placeholder-123"}
          userName={user.username}
        />

        <TouchableOpacity
          style={[
            tw`w-full py-5 rounded-[20px] flex-row items-center justify-center mt-7`,
            {
              backgroundColor: "#216B5B",
              shadowColor: "#0F3D33",
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.18,
              shadowRadius: 12,
              elevation: 4,
            },
          ]}
          onPress={() => {
            navigation.navigate("Scan");
          }}
        >
          <FontAwesome5
            name="qrcode"
            size={24}
            color="white"
            style={tw`mr-3`}
          />
          <Text style={tw`text-white font-bold text-[18px]`}>Show QR</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
