import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableWithoutFeedback,
  Animated,
  useWindowDimensions,
  Image,
} from "react-native";
import tw from "twrnc";

import { apiService } from "../services";

// Stat: small label + bold value
type StatProps = { label: string; value: string | number };
export const Stat: React.FC<StatProps> = ({ label, value }) => (
  <View style={tw`flex-1 items-start`}>
    <Text style={tw`text-xs text-white/90`}>{label}</Text>
    <Text style={tw`text-xl font-bold text-white`}>{value}</Text>
  </View>
);

// Hero card with flip animation and responsive sizing
type CardFrontProps = {
  username: string;
  active: number;
  best: number;
  streak: number;
};
const CardFront: React.FC<CardFrontProps> = ({
  username,
  active,
  best,
  streak,
}) => (
  <View style={tw`bg-indigo-600 rounded-3xl p-6 justify-between flex-1`}>
    <View style={tw`flex-row items-start justify-between`}>
      <View>
        <Text style={tw`text-sm text-indigo-100`}>Welcome back,</Text>
        <Text style={tw`text-2xl font-extrabold text-white`}>{username}</Text>
      </View>
    </View>

    <View style={tw`flex-row items-center w-full mt-2`}>
      <Stat label="Active" value={active} />
      <Stat label="Best" value={`${best}%`} />
      <Stat label="Streak" value={`${streak}d`} />
    </View>

    <Text style={tw`text-xs text-indigo-100 mt-3`}>
      Tap to flip — QR coming soon
    </Text>
  </View>
);

const CardBack: React.FC = () => (
  <View
    style={tw`bg-neutral-800 rounded-3xl p-6 items-center justify-center flex-1`}
  >
    <Text style={tw`text-lg font-bold text-white mb-4`}>Your Stampro QR</Text>
    <View
      style={tw`bg-white rounded-lg w-40 h-40 items-center justify-center mb-4`}
    >
      <Image
        source={{ uri: apiService.getUserQrUrl() }}
        style={{ width: 120, height: 120 }}
        resizeMode="contain"
      />
    </View>
    <Text style={tw`text-sm text-neutral-300 text-center`}>
      Use this to collect stamps at merchants
    </Text>
  </View>
);

type HeroProps = {
  username: string;
  active: number;
  best: number;
  streak: number;
  flipped: boolean;
  onFlip: () => void;
};
const HeroLoyaltyCard: React.FC<HeroProps> = ({
  username,
  active,
  best,
  streak,
  flipped,
  onFlip,
}) => {
  // animation value from 0 -> 180
  const anim = useRef(new Animated.Value(flipped ? 180 : 0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const chevronPulse = useRef(new Animated.Value(1)).current;

  const { height } = useWindowDimensions();
  // responsive card height: between 240 and 380 depending on screen height
  const cardHeight = Math.max(240, Math.min(380, Math.round(height * 0.32)));

  useEffect(() => {
    Animated.timing(anim, {
      toValue: flipped ? 180 : 0,
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [flipped, anim]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(chevronPulse, {
          toValue: 1.15,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(chevronPulse, {
          toValue: 1.0,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [chevronPulse]);

  const frontInterpolate = anim.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });
  const backInterpolate = anim.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onFlip}
    >
      <Animated.View
        style={[tw`w-full`, { height: cardHeight, transform: [{ scale }] }]}
      >
        <View style={tw`relative w-full h-full`}>
          {/* Front face */}
          <Animated.View
            style={[
              tw`absolute inset-0 rounded-3xl overflow-hidden`,
              {
                backfaceVisibility: "hidden",
                transform: [{ rotateY: frontInterpolate }],
              },
            ]}
          >
            <CardFront
              username={username}
              active={active}
              best={best}
              streak={streak}
            />
          </Animated.View>

          {/* Back face */}
          <Animated.View
            style={[
              tw`absolute inset-0 rounded-3xl overflow-hidden`,
              {
                backfaceVisibility: "hidden",
                transform: [{ rotateY: backInterpolate }],
              },
            ]}
          >
            <CardBack />
          </Animated.View>

          {/* Chevron affordance */}
          <Animated.View
            accessibilityRole="button"
            accessible
            accessibilityLabel={flipped ? "Hide QR details" : "Show QR details"}
            style={[
              tw`absolute right-4 top-4`,
              { transform: [{ scale: chevronPulse }] },
            ]}
          >
            <View
              style={tw`w-7 h-7 rounded-full items-center justify-center bg-white/12 border border-white/20`}
            >
              <Text style={tw`text-white font-bold text-sm`}>i</Text>
            </View>
          </Animated.View>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default HeroLoyaltyCard;
