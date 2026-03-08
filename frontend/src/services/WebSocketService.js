import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const SOCKET_URL = 'http://localhost:8080/ws';

class WebSocketService {
  constructor() {
    this.client = null;
    this.isConnected = false;
  }

  connect(onConnectedCallback, onErrorCallback) {
    const socket = new SockJS(SOCKET_URL);
    
    this.client = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      debug: (str) => {
        console.log('[WS Debug]:', str);
      },
      onConnect: (frame) => {
        console.log('WebSocket Conectat!');
        this.isConnected = true;
        if (onConnectedCallback) onConnectedCallback();
      },
      onStompError: (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
        console.error('Additional details: ' + frame.body);
        if (onErrorCallback) onErrorCallback(frame);
      },
    });

    this.client.activate();
  }

  subscribeToRide(rideId, onMessageReceived) {
    if (!this.client || !this.isConnected) {
      console.error("Nu ești conectat la WebSocket!");
      return;
    }

    console.log(`Abonare la topic: /topic/ride/${rideId}`);
    
    return this.client.subscribe(`/topic/ride/${rideId}`, (message) => {
      if (message.body) {
        const data = JSON.parse(message.body);
        onMessageReceived(data);
      }
    });
  }

  sendLocationUpdate(rideId, latitude, longitude) {
    if (!this.client || !this.isConnected) return;

    const payload = { latitude, longitude };
    
    this.client.publish({
      destination: `/app/ride/${rideId}/location`,
      body: JSON.stringify(payload),
    });
  }

  disconnect() {
    if (this.client) {
      this.client.deactivate();
      this.isConnected = false;
      console.log("WebSocket Deconectat");
    }
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;