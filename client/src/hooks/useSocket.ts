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

    const socket = io(SOCKET_URL, {
      withCredentials: true,
      auth: { token: (window as any).__socketToken || "" },
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, [user]);

  return socketRef;
};
