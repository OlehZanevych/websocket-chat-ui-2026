import { Injectable } from '@angular/core';
import { AuthStorageService } from './auth-storage.service';
import { environment } from '../../environments/environment';
import { MessageResponse } from '../models';

declare var SockJS: any;
declare var Stomp: any;

@Injectable({ providedIn: 'root' })
export class WebSocketService {
  private client: any = null;
  private subscriptions: Map<number, any> = new Map();

  constructor(private authStorage: AuthStorageService) {}

  connect(onConnect?: () => void): void {
    const token = this.authStorage.getToken();
    if (!token) { console.error('WebSocket: No token available'); return; }

    const socket = new SockJS(environment.wsUrl);
    this.client = Stomp.over(socket);
    this.client.debug = () => {};

    this.client.connect(
      { Authorization: `Bearer ${token}` },
      () => { console.log('WebSocket: Connected'); onConnect?.(); },
      (err: any) => { console.error('WebSocket: Error', err); setTimeout(() => this.connect(onConnect), 3000); }
    );
  }

  subscribe(chatId: number, callback: (msg: MessageResponse) => void): void {
    if (!this.client?.connected) return;
    const sub = this.client.subscribe(`/topic/chat/${chatId}`, (message: any) => {
      callback(JSON.parse(message.body));
    });
    this.subscriptions.set(chatId, sub);
  }

  unsubscribe(chatId: number): void {
    this.subscriptions.get(chatId)?.unsubscribe();
    this.subscriptions.delete(chatId);
  }

  sendMessage(chatId: number, content: string): void {
    if (!this.client?.connected) { console.error('WebSocket: Not connected, cannot send'); return; }
    console.log('WebSocket: Sending to /app/chat/' + chatId);
    this.client.send(`/app/chat/${chatId}`, {}, JSON.stringify({ content }));
  }

  disconnect(): void {
    this.subscriptions.clear();
    this.client?.disconnect(() => {});
    this.client = null;
  }
}
