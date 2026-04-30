/* eslint-disable @typescript-eslint/no-explicit-any */
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  Image,
  Alert,
  Platform,
} from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import tw from "twrnc";

import { apiService } from "../services";
import type { Card, Offer } from "../types/Api";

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
  const { height } = useWindowDimensions();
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

  // role + offers (cafe view)
  const [isCafe, setIsCafe] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loadingOffers, setLoadingOffers] = useState(false);

  useEffect(() => {
    const loadUserAndOffers = async () => {
      try {
        const user = await apiService.getUser();
        const cafeMode = user?.type === "cafe";
        setIsCafe(!!cafeMode);

        if (cafeMode) {
          setLoadingOffers(true);
          const data = await apiService.getCafeOffers();
          setOffers(data);
        }
      } catch (err) {
        console.warn("Offers load error:", err);
      } finally {
        setLoadingOffers(false);
      }
    };

    // load on mount and whenever the screen gains focus (so newly-created offers appear)
    const unsub = (navigation as any).addListener("focus", () => {
      loadUserAndOffers().catch(() => {});
    });

    loadUserAndOffers().catch(() => {});
    return unsub;
  }, [navigation]);

  const handleDeleteOffer = async (id: string) => {
    const executeDelete = async () => {
      setLoadingOffers(true);
      const success = await apiService.deleteOffer(id);
      if (success) {
        setOffers((prev) => prev.filter((o) => o.id !== id));
      } else {
        if (Platform.OS === "web") {
          window.alert("Failed to delete offer.");
        } else {
          Alert.alert("Error", "Failed to delete offer.");
        }
      }
      setLoadingOffers(false);
    };

    if (Platform.OS === "web") {
      if (window.confirm("Are you sure you want to delete this offer?")) {
        await executeDelete();
      }
    } else {
      Alert.alert(
        "Delete Offer",
        "Are you sure you want to delete this offer?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: executeDelete,
          },
        ]
      );
    }
  };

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

  const arcRatio = 0.88;
  const compact = height < 820;
  const ringSize = compact ? 184 : 210;
  const ringViewBox = ringSize;
  const ringCenter = ringSize / 2;
  const ringRadius = compact ? 70 : 80;
  const ringStroke = compact ? 14 : 16;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringArcLength = ringCircumference * arcRatio;
  const ringProgressOffset = ringArcLength * (1 - progress);
  const heroScale = Math.min(1, Math.max(0.84, height / 840));
  const heroTitleSize = Math.round(38 * heroScale);
  const heroSubtitleSize = Math.round(14 * heroScale);

  if (isCafe) {
    const canAdd = offers.length < 3;

    return (
      <SafeAreaView style={tw`flex-1 bg-[#F2F0ED]`}>
        <View style={tw`flex-1 px-5 pt-4 pb-34`}>
          <View style={tw`flex-row items-center justify-between`}>
            <TouchableOpacity
              style={tw`w-10 h-10 items-center justify-center`}
              onPress={() => {
                (navigation.navigate as any)("CafeTabs");
              }}
            >
              <Ionicons name="arrow-back" size={34} color="#0E1832" />
            </TouchableOpacity>
            <Text style={tw`text-[#0E1832] font-bold text-[22px]`}>Offers</Text>
            <View style={tw`w-10 h-10`} />
          </View>

          <View style={tw`mt-6`}>
            {loadingOffers ? (
              <Text style={tw`text-center text-[#7B8BA3]`}>Loading offers…</Text>
            ) : offers.length === 0 ? (
              <View style={tw`items-center`}>
                <Text style={tw`text-lg text-[#657A98] mb-4`}>You have no offers yet.</Text>
                <Text style={tw`text-sm text-[#90A0B8]`}>Create up to 3 offers for customers to redeem.</Text>
              </View>
            ) : (
              <View style={tw`gap-3`}>
                {offers.map((o) => (
                  <View key={o.id} style={tw`flex-row bg-white rounded-xl p-3 items-center`}>
                    {o.image ? (
                      <Image source={{ uri: o.image }} style={{ width: 84, height: 56, borderRadius: 8, marginRight: 12 }} />
                    ) : (
                      <View style={[tw`w-20 h-14 rounded-md bg-gray-200 mr-3`]} />
                    )}

                    <View style={tw`flex-1`}>
                      <Text numberOfLines={1} style={tw`font-bold text-[16px] text-[#0E1832]`}>{o.title}</Text>
                      {o.subtitle ? <Text style={tw`text-sm text-[#7B8BA3] mt-1`}>{o.subtitle}</Text> : null}
                    </View>

                    <Text style={tw`text-sm text-[#7B8BA3] mr-3`}>{o.stamps}★</Text>

                    <TouchableOpacity
                      style={tw`p-2 bg-red-50 rounded-full`}
                      onPress={() => handleDeleteOffer(o.id)}
                    >
                      <Ionicons name="trash-outline" size={20} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

        <View style={tw`absolute bottom-6 left-0 right-0 items-center`}>
          <TouchableOpacity
            style={[
              tw`rounded-full px-8 py-4 flex-row items-center`,
              {
                backgroundColor: canAdd ? "#237763" : "#9CA3AF",
                shadowColor: "#0F3D33",
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.25,
                shadowRadius: 14,
                elevation: 8,
              },
            ]}
            onPress={() => (navigation.navigate as any)("CreateOffer")}
            disabled={!canAdd}
          >
            <FontAwesome5 name="plus" size={18} color="#EAF5F1" style={tw`mr-3`} />
            <Text style={tw`text-[#EAF5F1] font-bold text-[18px]`}>Add another offer</Text>
          </TouchableOpacity>
          {!canAdd ? <Text style={tw`text-xs text-[#7B8BA3] mt-2`}>Maximum 3 offers</Text> : null}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-[#F2F0ED]`}>
      <View style={tw`flex-1 px-5 pt-4 pb-34`}>
        <View style={tw`flex-row items-center justify-between`}>
          <TouchableOpacity
            style={tw`w-10 h-10 items-center justify-center`}
            onPress={() => {
              navigation.navigate("Home" as never);
            }}
          >
            <Ionicons name="arrow-back" size={34} color="#0E1832" />
          </TouchableOpacity>
          <Text style={tw`text-[#0E1832] font-bold text-[22px]`}>
            My Rewards
          </Text>
          <TouchableOpacity
            style={tw`w-10 h-10 items-center justify-center`}
            onPress={() => {
              (navigation.navigate as any)("Home", { screen: "History" });
            }}
          >
            <Ionicons name="time-outline" size={32} color="#0E1832" />
          </TouchableOpacity>
        </View>

        <View style={tw`items-center mt-4`}>
          <View style={{ width: ringSize, height: ringSize }}>
            <Svg
              width={ringViewBox}
              height={ringViewBox}
              viewBox={`0 0 ${ringViewBox} ${ringViewBox}`}
            >
              <G rotation="-112" origin={`${ringCenter}, ${ringCenter}`}>
                <Circle
                  cx={ringCenter}
                  cy={ringCenter}
                  r={ringRadius}
                  stroke="#DDE3EA"
                  strokeWidth={ringStroke}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${ringArcLength} ${ringCircumference}`}
                />
                <Circle
                  cx={ringCenter}
                  cy={ringCenter}
                  r={ringRadius}
                  stroke="#237763"
                  strokeWidth={ringStroke}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${ringArcLength} ${ringCircumference}`}
                  strokeDashoffset={ringProgressOffset}
                />
              </G>
            </Svg>

            <View style={tw`absolute inset-0 items-center justify-center`}>
              <View style={tw`flex-row items-end`}>
                <Text
                  style={tw`text-[#0E1832] text-[48px] font-bold leading-[50px]`}
                >
                  {stamps}
                </Text>
                <Text
                  style={tw`text-[#90A0B8] text-[36px] leading-[42px]`}
                >{`/${totalStamps}`}</Text>
              </View>
              <Text style={tw`text-[#B07A41] text-[13px] tracking-[2px] mt-1`}>
                BEANS
              </Text>
            </View>
          </View>

          <Text
            style={[
              tw`text-[#0E1832] font-bold mt-2`,
              { fontSize: heroTitleSize, lineHeight: heroTitleSize + 2 },
            ]}
          >
            Almost there!
          </Text>
          <Text
            style={[
              tw`text-[#657A98] mt-1 text-center`,
              { fontSize: heroSubtitleSize, lineHeight: heroSubtitleSize + 4 },
            ]}
          >
            {`Collect ${remaining} more beans for a free Latte`}
          </Text>
        </View>

        <Text style={tw`text-[#0E1832] text-[30px] font-bold mt-3 mb-2`}>
          Your Milestones
        </Text>

        <View style={tw`gap-2`}>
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
                  tw`rounded-[18px] px-4 py-3 flex-row items-center`,
                  { backgroundColor: "#FAFBFC" },
                ]}
              >
                <View
                  style={[
                    tw`w-14 h-14 rounded-[14px] items-center justify-center mr-3`,
                    { backgroundColor: isLocked ? "#F4F6F8" : "#F4EFE8" },
                  ]}
                >
                  <FontAwesome5
                    name={item.icon}
                    size={20}
                    color={isLocked ? "#CFD6DF" : "#B07A41"}
                  />
                </View>

                <View style={tw`flex-1`}>
                  <Text
                    numberOfLines={1}
                    style={[tw`text-[16px] font-bold`, { color: cardMuted }]}
                  >
                    {item.title}
                  </Text>
                  {isProgress ? (
                    <View style={tw`mt-1`}>
                      <View
                        style={tw`h-2 rounded-full bg-[#E5EAF0] overflow-hidden`}
                      >
                        <View
                          style={[
                            tw`h-2 rounded-full`,
                            {
                              width: `${progressPct * 100}%`,
                              backgroundColor: "#78A9A0",
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={tw`text-right text-[11px] text-[#7B8BA3] mt-1`}
                      >
                        {item.subtitle}
                      </Text>
                    </View>
                  ) : (
                    <Text style={[tw`text-[12px] mt-1`, { color: subMuted }]}>
                      {item.subtitle}
                    </Text>
                  )}
                </View>

                {isReady ? (
                  <TouchableOpacity
                    style={[
                      tw`ml-2 rounded-[14px] px-4 py-3`,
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
                    <Text style={tw`text-white font-semibold text-[14px]`}>
                      Redeem
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <Ionicons
                    name="lock-closed"
                    size={18}
                    color={isLocked ? "#CFD6DF" : "#BFC9D8"}
                    style={tw`ml-2`}
                  />
                )}
              </View>
            );
          })}
        </View>
      </View>

      <View style={tw`absolute bottom-6 left-0 right-0 items-center`}>
        <TouchableOpacity
          style={[
            tw`rounded-full px-8 py-4 flex-row items-center`,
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
            (navigation.navigate as any)("Home", { screen: "Scan" });
          }}
        >
          <FontAwesome5
            name="qrcode"
            size={22}
            color="#EAF5F1"
            style={tw`mr-3`}
          />
          <Text style={tw`text-[#EAF5F1] font-bold text-[18px]`}>
            Scan to Earn
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
