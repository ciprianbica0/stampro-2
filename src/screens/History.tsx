import { FontAwesome5 } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import tw from "twrnc";

import { HomeStackParamList } from "../types/navigation";

// Mock Data for Transactions
const TRANSACTIONS = [
  {
    id: "1",
    date: "Oct 26, 2023",
    cafe: "Cafe Lux",
    item: "Large Latte",
    points: 50,
    icon: "coffee",
  },
  {
    id: "2",
    date: "Oct 24, 2023",
    cafe: "Daily Grind",
    item: "Blueberry Muffin",
    points: 30,
    icon: "cookie-bite",
  },
  {
    id: "3",
    date: "Oct 20, 2023",
    cafe: "Espresso Express",
    item: "Cappuccino",
    points: 40,
    icon: "mug-hot",
  },
];

type HistoryProps = NativeStackScreenProps<HomeStackParamList, "History">;

export default function History({ navigation }: HistoryProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [points, setPoints] = React.useState(250);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [goal, setGoal] = React.useState(500);

  return (
    <SafeAreaView style={tw`flex-1 bg-[#FDF8F2]`}>
      <View style={tw`p-4 flex-row justify-between items-center`}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
        >
          <FontAwesome5 name="chevron-left" size={20} color="#3E2723" />
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold text-[#3E2723]`}>
          Customer Activity
        </Text>
        <TouchableOpacity>
          <FontAwesome5 name="filter" size={20} color="#8D6E63" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={tw`p-4`}>
        {/* Loyalty Progress Card */}
        <View
          style={tw`bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8`}
        >
          <Text style={tw`text-center text-lg font-bold text-[#3E2723] mb-4`}>
            Loyalty Progress: Gold Member
          </Text>

          <View style={tw`flex-row items-center justify-center mb-4 gap-6`}>
            {/* Circular Progress Placeholder */}
            <View
              style={tw`w-24 h-24 rounded-full border-8 border-[#A1887F] items-center justify-center`}
            >
              <FontAwesome5 name="coffee" size={32} color="#8D6E63" />
            </View>

            <View>
              <Text style={tw`text-2xl font-bold text-[#3E2723]`}>
                {points} / {goal} Points
              </Text>
              <Text style={tw`text-[#5D4037]`}>5 Stamps to Free Drink</Text>
            </View>
          </View>

          <Text style={tw`text-center text-gray-500 text-sm`}>
            Next reward: 10% off pastry.
          </Text>
        </View>

        {/* Recent Transactions */}
        <Text style={tw`text-xl font-bold text-[#3E2723] mb-4`}>
          Recent Transactions
        </Text>

        <View style={tw`bg-white rounded-3xl p-4 shadow-sm`}>
          {TRANSACTIONS.map((tx, index) => (
            <View key={tx.id}>
              {/* Date Header (simplified: only show if different or just show inside item for now to match design approx) */}
              {(index === 0 || TRANSACTIONS[index - 1].date !== tx.date) && (
                <Text style={tw`text-gray-500 text-sm font-medium mb-3 mt-2`}>
                  {tx.date}
                </Text>
              )}

              <View style={tw`flex-row items-center justify-between mb-4`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`bg-[#FDF8F2] p-3 rounded-full mr-4`}>
                    <FontAwesome5 name={tx.icon} size={20} color="#8D6E63" />
                  </View>
                  <View>
                    <Text style={tw`text-[#3E2723] font-bold text-base`}>
                      {tx.cafe}
                    </Text>
                    <Text style={tw`text-gray-500 text-sm`}>{tx.item}</Text>
                  </View>
                </View>
                <Text style={tw`text-[#3E2723] font-bold text-base`}>
                  +{tx.points} Points
                </Text>
              </View>

              {index < TRANSACTIONS.length - 1 && (
                <View style={tw`h-[1px] bg-gray-100 mb-4`} />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
