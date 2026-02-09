import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import tw from "twrnc";

export type ProgressItem = {
  id: string;
  title: string;
  current: number;
  total: number;
  image: string;
};

type Props = {
  items: ProgressItem[];
  title?: string;
  onSeeAll?: () => void;
  size?: "xs" | "sm" | "md" | "lg";
};

export default function AlmostThere({
  items,
  title = "Almost there",
  onSeeAll,
  size = "md",
}: Props) {
  const imageClass = {
    xs: `w-8 h-8 rounded-sm mr-3`,
    sm: `w-10 h-10 rounded-md mr-3`,
    md: `w-12 h-12 rounded-lg mr-3`,
    lg: `w-16 h-16 rounded-xl mr-3`,
  }[size];

  const titleClass = {
    xs: `text-sm`,
    sm: `text-base`,
    md: `text-lg`,
    lg: `text-xl`,
  }[size];

  const countClass = {
    xs: `text-xs`,
    sm: `text-sm`,
    md: `text-base`,
    lg: `text-lg`,
  }[size];

  const mlClass = {
    xs: `ml-10`,
    sm: `ml-12`,
    md: `ml-14`,
    lg: `ml-16`,
  }[size];

  return (
    <View style={tw`mt-6 bg-[#F4E8D7] rounded-[24px] p-5`}>
      <View style={tw`flex-row items-center justify-between mb-4`}>
        <Text style={tw`text-[#0F1114] ${titleClass} font-bold`}>{title}</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={tw`text-[#216B5B] text-base font-medium`}>See all</Text>
        </TouchableOpacity>
      </View>

      {items.map((item) => {
        const safeTotal = Math.max(1, item.total);
        const progress = Math.min(1, Math.max(0, item.current / safeTotal));

        return (
          <View key={item.id} style={tw`mb-4 last:mb-0`}>
            <View style={tw`flex-row items-center`}>
              <Image
                source={{ uri: item.image }}
                style={tw`${imageClass}`}
                resizeMode="cover"
              />

              <View style={tw`flex-1`}>
                <Text
                  numberOfLines={1}
                  style={tw`text-[#0F1114] ${titleClass} font-medium`}
                >
                  {item.title}
                </Text>
              </View>

              <View
                style={[
                  tw`px-3 py-1 rounded-full border`,
                  { borderColor: "#1B5E5D" },
                ]}
              >
                <Text style={tw`${countClass} text-[#1B5E5D] font-medium`}>
                  {`${item.current}/${safeTotal}`}
                </Text>
              </View>
            </View>

            <View style={tw`mt-3 ${mlClass} h-3 rounded-full bg-white/85`}>
              <View
                style={[
                  tw`h-3 rounded-full`,
                  { width: `${progress * 100}%`, backgroundColor: "#0B6A75" },
                ]}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}
