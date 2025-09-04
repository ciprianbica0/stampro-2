import React from "react";
import { View, Text } from "react-native";
import tw from "twrnc";

// Presentational KPI component
type KPIProps = { label: string; value: string | number };
export const KPI: React.FC<KPIProps> = ({ label, value }) => {
  return (
    <View
      style={tw`flex-1 bg-white/80 p-3 rounded-2xl items-center justify-center shadow-sm mr-2`}
    >
      <Text style={tw`text-sm text-gray-500`}>{label}</Text>
      <Text style={tw`text-lg font-semibold text-gray-800`}>{value}</Text>
    </View>
  );
};

export default KPI;
