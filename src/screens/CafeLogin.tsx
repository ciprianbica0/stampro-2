import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";

import CredentialsModal from "../components/auth/CredentialsModal";
import { supabase } from "../lib/supabase";
import { SERVICE_CONFIG } from "../services/config";

export default function CafeLoginScreen() {
  const [visible, setVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigation();

  type AuthenticateRow = { id: string; username: string; type: string };

  const handleSubmit = async (username: string, password: string) => {
    setError(null);
    setLoading(true);
    try {
      // dev mock shortcut
      if (__DEV__ && SERVICE_CONFIG.USE_MOCKS_IN_DEV) {
        if (username === "TestCoffee" && password === "test") {
          await AsyncStorage.setItem(
            "cafe_session",
            JSON.stringify({
              id: "test-cafe-user",
              username: "TestCoffee",
              type: "cafe",
            }),
          );
          setVisible(false);
          /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
          (navigation as any).navigate("CafeTabs");
          return;
        }

        setError("Invalid username or password");
        return;
      }

      const res = await supabase.rpc("authenticate_user", {
        username,
        password,
      });
      const data = res.data as AuthenticateRow[] | null;

      if (!data || data.length === 0) {
        setError("Invalid username or password");
        return;
      }

      const row = data[0];

      // Persist a lightweight local session so UI can treat the user as a cafe
      await AsyncStorage.setItem(
        "cafe_session",
        JSON.stringify({
          id: row.id,
          username: row.username,
          type: row.type,
        }),
      );

      setVisible(false);
      /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
      (navigation as any).navigate("CafeTabs");
    } catch (err) {
      console.error(err);
      setError("Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <CredentialsModal
      visible={visible}
      title="Cafe Log In"
      submitLabel="Sign in"
      initialUsername=""
      onClose={() => {
        setVisible(false);
      }}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    />
  );
}

