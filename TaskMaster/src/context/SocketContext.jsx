import { createContext, useState, useEffect, useRef, useContext } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthProvider";
import { API_CONFIG } from "../config/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SocketContext = createContext();

const SocketProvider = ({ children }) => {
  const { isLoggedIn, authToken } = useAuth();
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cleanup = false;

    const initializeSocket = async () => {
      if (isLoggedIn && authToken) {
        try {
          // Get stored token if authToken is not available
          const token = authToken || await AsyncStorage.getItem('authToken');
          
          if (token && !cleanup) {
            socketRef.current = io(API_CONFIG.baseURL, {
              auth: {
                token,
              },
              transports: ['websocket'],
              timeout: 20000,
            });

            socketRef.current.on("connect", () => {
              setConnected(true);
              setError(null);
              console.log('Socket connected');
            });

            socketRef.current.on("disconnect", (reason) => {
              setConnected(false);
              console.log('Socket disconnected:', reason);
            });

            socketRef.current.on("connect_error", (error) => {
              setError(error.message);
              console.error('Socket connection error:', error);
            });

            socketRef.current.on("auth_error", (error) => {
              setError("Authentication failed");
              console.error('Socket auth error:', error);
              // Optionally trigger logout here
            });
          }
        } catch (error) {
          console.error('Socket initialization error:', error);
          setError(error.message);
        }
      }
    };

    initializeSocket();

    return () => {
      cleanup = true;
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      setConnected(false);
    };
  }, [isLoggedIn, authToken]);

  const emitEvent = (event, data) => {
    if (socketRef.current && connected) {
      socketRef.current.emit(event, data);
    }
  };

  const onEvent = (event, callback) => {
    if (socketRef.current) {
      socketRef.current.on(event, callback);
    }
  };

  const offEvent = (event, callback) => {
    if (socketRef.current) {
      socketRef.current.off(event, callback);
    }
  };

  return (
    <SocketContext.Provider 
      value={{ 
        socket: socketRef.current, 
        connected, 
        error,
        emitEvent,
        onEvent,
        offEvent
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export { SocketProvider, SocketContext };

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

