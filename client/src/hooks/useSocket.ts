import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { SOCKET_URL } from "@/constants";
import { useAuth } from "@/context/AuthContext";

// NOTE: token retrieval here assumes an accessible auth token; since this app
// uses httpOnly cookies for API auth, expose a short-lived socket token via
// /api/auth/me or a dedicated endpoint in a production build.
export const useSocket = () => {
  const { user } = useAuth();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    const connect = async () => {
      try {
        const resp = await fetch("/api/auth/socket-token", { credentials: "include" });
        const json = await resp.json();
        const token = json?.token || "";
        if (cancelled) return;

        const socket = io(SOCKET_URL, {
          withCredentials: true,
          auth: { token },
        });

        socketRef.current = socket;
      } catch {
        // If token minting fails, keep socket disconnected.
      }
    };

    connect();

    return () => {
      cancelled = true;
      socketRef.current?.disconnect();
      socketRef.current = null;
    };

  }, [user]);

  return socketRef;
};
