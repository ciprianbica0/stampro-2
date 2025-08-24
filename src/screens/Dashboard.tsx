import React from 'react';
import { SafeAreaView, ScrollView, View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../types/navigation';
import { MOCK_CARDS, MOCK_OFFERS, MOCK_USER } from '../data/mock';
import ProgressBar from '../components/ProgressBar';
import HeroLoyaltyCard from '../components/HeroLoyaltyCard';

export default function Dashboard({ navigation }: NativeStackScreenProps<HomeStackParamList, 'Dashboard'>) {
  const activeCards = MOCK_CARDS.filter(c => c.progress > 0).length;
  const bestProgress = Math.max(...MOCK_CARDS.map(c => c.progress));
  const streak = 6; // mock

  const renderOffer = ({ item }: { item: typeof MOCK_OFFERS[0] }) => (
    <View style={tw`w-56 mr-3 bg-white rounded-2xl overflow-hidden shadow`}> 
      <Image source={{ uri: item.image }} style={tw`h-28 w-full`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-semibold text-gray-800`}>{item.title}</Text>
        <Text style={tw`text-xs text-gray-500 mt-1`}>{item.subtitle}</Text>
      </View>
    </View>
  );

  const renderCard = ({ item }: { item: typeof MOCK_CARDS[0] }) => {
    const nearGoal = item.progress >= 90;
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('CardDetails', { cardId: item.id })}
        style={tw`mb-3 bg-white p-4 rounded-2xl shadow`}
      >
        <View style={tw`flex-row items-center justify-between mb-3`}>
          <View>
            <Text style={tw`text-base font-semibold text-gray-800`}>{item.brand}</Text>
            <Text style={tw`text-xs text-gray-500`}>{item.stamps}/{item.totalStamps} stamps</Text>
          </View>
          {nearGoal ? (
            <View style={tw`bg-yellow-100 px-3 py-1 rounded-full`}> 
              <Text style={tw`text-sm text-yellow-800`}>Near goal</Text>
            </View>
          ) : null}
        </View>

        <ProgressBar percent={item.progress} />
        <View style={tw`flex-row justify-between mt-2`}>
          <Text style={tw`text-xs text-gray-500`}>Progress</Text>
          <Text style={tw`text-xs text-gray-500`}>{item.progress}%</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const [flipped, setFlipped] = React.useState(false);

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <ScrollView contentContainerStyle={tw`p-4`}> 
        {/* Hero loyalty card replaces the header + Stats */}
        <HeroLoyaltyCard
          username={MOCK_USER.username}
          active={activeCards}
          best={bestProgress}
          streak={streak}
          flipped={flipped}
          onFlip={() => setFlipped(v => !v)}
        />

        <View style={tw`mb-4`}> 
          <View style={tw`flex-row items-center justify-between mb-2`}> 
            <Text style={tw`text-base font-semibold text-gray-800`}>Offers</Text>
            <Text style={tw`text-xs text-indigo-500`}>See all</Text>
          </View>
          <FlatList
            data={MOCK_OFFERS}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderOffer}
            keyExtractor={o => o.id}
          />
        </View>

        <View>
          <Text style={tw`text-base font-semibold text-gray-800 mb-3`}>Your Cards</Text>
          <FlatList
            data={MOCK_CARDS}
            renderItem={renderCard}
            keyExtractor={c => c.id}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
