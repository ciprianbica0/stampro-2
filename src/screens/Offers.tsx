import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native';
import tw from 'twrnc';
import { useNavigation, useIsFocused } from '@react-navigation/native';

type Offer = {
  id: string;
  title: string;
  stamps: number;
  image?: string;
};

export default function OffersScreen() {
  const [cafe, setCafe] = useState<{ username: string } | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    fetch('http://localhost:4000/cafe')
      .then(res => res.json())
      .then(data => setCafe(data))
      .catch(() => setCafe(null));
  }, []);

  useEffect(() => {
    fetch('http://localhost:4000/offers')
      .then(res => res.json())
      .then(data => setOffers(data))
      .catch(() => setOffers([]));
  }, [isFocused]);

  return (
    <View style={tw`flex-1 items-center bg-gray-50`}>
      <Text style={tw`text-2xl font-bold mt-8 mb-2`}>Cafe Offers</Text>
      <Text style={tw`text-lg text-gray-700 mb-6`}>
        {cafe ? `Welcome, ${cafe.username}` : 'Loading cafe name...'}
      </Text>
      <FlatList
        data={offers}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <View style={tw`w-full items-center mt-4`}>
            <View style={tw`w-32 h-32 mb-4 justify-center items-center`}>
              <Image
                source={{ uri: 'https://picsum.photos/200/200?blur=2' }}
                style={{ width: 128, height: 128, position: 'absolute', borderRadius: 16, opacity: 0.7 }}
                blurRadius={10}
              />
              <TouchableOpacity
                style={tw`bg-emerald-600 rounded-full w-16 h-16 justify-center items-center shadow-lg`}
                onPress={() => navigation.navigate('CreateOffer')}
              >
                <Text style={tw`text-white text-3xl font-bold`}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={tw`text-gray-500 mb-4`}>Add a new offer</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={tw`w-11/12 bg-white rounded-xl shadow p-4 mb-3 flex-row items-center`}>
            <Image
              source={{ uri: item.image || `https://picsum.photos/60/60?random=${item.id}` }}
              style={tw`w-14 h-14 rounded-lg mr-4`}
            />
            <View style={tw`flex-1`}>
              <Text style={tw`text-lg font-bold text-gray-800`}>{item.title}</Text>
              <View style={tw`flex-row items-center mt-1 flex-wrap`}>
                <Text style={tw`text-sm text-gray-600 mr-2`}>Stamps needed:</Text>
                {[...Array(item.stamps > 20 ? 20 : item.stamps)].map((_, i) => (
                  <Text key={i} style={tw`text-yellow-500 text-lg`}>★</Text>
                ))}
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}