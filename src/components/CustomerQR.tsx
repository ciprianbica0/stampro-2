import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import QRCode from "react-native-qrcode-svg";
import tw from "twrnc";

type CustomerQRProps = {
  userId: string;
  userName?: string;
};

export const CustomerQR: React.FC<CustomerQRProps> = ({ userId, userName }) => {
  const [qrData, setQrData] = useState("");

  useEffect(() => {
    // Generate QR data with timestamp for refresh
    const generateQR = () => {
      const timestamp = Date.now();
      const data = `stampro://customer/${userId}?t=${timestamp}`;
      setQrData(data);
    };

    generateQR();

    // Optional: Refresh QR every 60 seconds to prevent screenshots
    const interval = setInterval(generateQR, 60000);

    return () => {
      clearInterval(interval);
    };
  }, [userId]);

  if (!qrData) return null;

  return (
    <View style={tw`bg-white p-6 rounded-3xl items-center shadow-lg`}>
      <Text style={tw`text-lg font-bold text-gray-900 mb-2`}>
        Your Loyalty QR
      </Text>
      {userName ? (
        <Text style={tw`text-sm text-gray-600 mb-4`}>{userName}</Text>
      ) : null}
      <View style={tw`bg-gray-50 p-4 rounded-2xl`}>
        <QRCode value={qrData} size={220} />
      </View>
      <Text style={tw`text-sm text-gray-500 mt-4 text-center px-4`}>
        Show this to the cafe staff to collect stamps
      </Text>
      <View style={tw`mt-3 bg-indigo-50 px-3 py-2 rounded-full`}>
        <Text style={tw`text-xs text-indigo-700 font-medium`}>
          🔄 Refreshes every minute
        </Text>
      </View>
    </View>
  );
};
