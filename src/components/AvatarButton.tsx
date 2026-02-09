import React from "react";
import {
  TouchableOpacity,
  View,
  Text,
  Image,
  ImageSourcePropType,
} from "react-native";
import tw from "twrnc";

type Props = {
  onPress?: () => void;
  source?: ImageSourcePropType;
  initials?: string;
  size?: "sm" | "md" | "lg";
  backgroundColor?: string;
};

export default function AvatarButton({
  onPress,
  source,
  initials,
  size = "md",
  backgroundColor = "#F7AF85",
}: Props) {
  const containerClass = {
    sm: `w-10 h-10 rounded-full items-center justify-center`,
    md: `w-14 h-14 rounded-full items-center justify-center`,
    lg: `w-16 h-16 rounded-full items-center justify-center`,
  }[size];

  const imageClass = {
    sm: `w-5 h-5`,
    md: `w-8 h-8`,
    lg: `w-10 h-10`,
  }[size];

  const badgeSize = {
    sm: 14,
    md: 16,
    lg: 18,
  }[size];

  const badgeFont = {
    sm: 10,
    md: 11,
    lg: 12,
  }[size];

  return (
    <TouchableOpacity
      style={[
        tw`${containerClass}`,
        {
          backgroundColor,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.12,
          shadowRadius: 6,
          elevation: 3,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {source ? (
        <Image source={source} style={tw`${imageClass}`} resizeMode="contain" />
      ) : (
        <View style={tw`items-center justify-center`}>
          <Text style={tw`text-white`}>{initials ?? "U"}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
