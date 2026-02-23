import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import tw from "twrnc";

type Props = {
  visible: boolean;
  title?: string;
  submitLabel?: string;
  initialUsername?: string;
  loading?: boolean;
  error?: string | null;
  onClose?: () => void;
  onSubmit: (username: string, password: string) => Promise<void> | void;
};

export default function CredentialsModal({
  visible,
  title = "Sign in",
  submitLabel = "Sign in",
  initialUsername = "",
  loading = false,
  error = null,
  onClose,
  onSubmit,
}: Props) {
  const [username, setUsername] = useState(initialUsername);
  const [password, setPassword] = useState("");

  useEffect(() => {
    setUsername(initialUsername ?? "");
    setPassword("");
  }, [initialUsername, visible]);

  const handlePress = async () => {
    await onSubmit(username.trim(), password);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={tw`flex-1 items-center justify-center bg-black/40 p-6`}>
        <View style={tw`w-full bg-white rounded-2xl p-6`}>
          <Text style={tw`text-xl font-bold text-[#0E1832] mb-2`}>{title}</Text>
          <Text style={tw`text-sm text-[#7B8BA3] mb-4`}>Enter your credentials to continue.</Text>

          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Username or email"
            autoCapitalize="none"
            style={tw`w-full bg-gray-100 rounded-xl p-3 mb-3`}
            returnKeyType="next"
            editable={!loading}
          />

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            style={tw`w-full bg-gray-100 rounded-xl p-3 mb-3`}
            returnKeyType="done"
            editable={!loading}
          />

          {error ? (
            <Text style={tw`text-sm text-red-500 mb-3`}>{error}</Text>
          ) : null}

          <View style={tw`flex-row gap-3 mt-1`}>
            <TouchableOpacity
              onPress={onClose}
              style={tw`flex-1 py-3 rounded-xl items-center border border-gray-200`}
              disabled={loading}
            >
              <Text style={tw`text-sm text-[#657A98]`}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handlePress}
              style={tw`flex-1 py-3 rounded-xl items-center ${loading ? "bg-gray-300" : "bg-emerald-600"}`}
              disabled={
                loading || username.trim().length === 0 || password.length === 0
              }
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={tw`text-white font-semibold`}>{submitLabel}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
