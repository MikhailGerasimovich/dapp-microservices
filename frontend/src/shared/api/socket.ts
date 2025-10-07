import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface SocketConfig {
  namespace: string;
  service?: 'gateway' | 'notification';
}

function createSocket(
  namespace: string,
  service: 'gateway' | 'notification' = 'gateway',
) {
  const baseUrl = import.meta.env.VITE_BASE_API_URL;
  const token = localStorage.getItem('accessToken');

  let socketUrl: string;
  if (service === 'notification') {
    const url = new URL(baseUrl);
    url.port = import.meta.env.VITE_NOTIFICATION_PORT ?? '3002';
    socketUrl = `${url.origin}/${namespace}`;
  } else {
    socketUrl = `${baseUrl}/${namespace}`;
  }

  return io(socketUrl, {
    withCredentials: true,
    transports: ['websocket'],
    auth: {
      token: token || '',
    },
    autoConnect: false,
    timeout: 20000,
    forceNew: true,
  });
}

export function useSocket({ namespace, service = 'gateway' }: SocketConfig) {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const newSocket = createSocket(namespace, service);

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [namespace, service]);

  return { socket };
}
