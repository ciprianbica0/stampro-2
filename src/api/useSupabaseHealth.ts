import { useEffect, useState } from "react";

import { supabase } from "../lib/supabase";

interface HealthStatus {
  status: "ok" | "error";
  message?: string;
}

export function useSupabaseHealth(): HealthStatus {
  const [health, setHealth] = useState<HealthStatus>({
    status: "error",
    message: "Checking connection...",
  });

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const { data, error } = await supabase
          .from("status_ping")
          .select("message, created_at")
          .order("created_at", { ascending: false })
          .limit(1)
          .single();

        if (error) {
          console.error("Supabase health check error:", error);
          setHealth({
            status: "error",
            message: error.message ?? "Failed to connect",
          });
          return;
        }

        if (data) {
          setHealth({
            status: "ok",
            message: data.message,
          });
        } else {
          setHealth({
            status: "error",
            message: "No status data found",
          });
        }
      } catch (err) {
        console.error("Unexpected error during health check:", err);
        setHealth({
          status: "error",
          message: err instanceof Error ? err.message : "Unknown error",
        });
      }
    };

    checkHealth().catch(() => {});

    // Optionally poll every 30 seconds
    const interval = setInterval(checkHealth, 30000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return health;
}
