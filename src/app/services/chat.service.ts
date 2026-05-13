import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ChatResponse, MessageResponse, CreateChatRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private url = `${environment.apiUrl}/chats`;

  constructor(private http: HttpClient) {}

  getChats(): Observable<ChatResponse[]> {
    return this.http.get<ChatResponse[]>(this.url);
  }

  createChat(request: CreateChatRequest): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(this.url, request);
  }

  getMessages(chatId: number): Observable<MessageResponse[]> {
    return this.http.get<MessageResponse[]>(`${this.url}/${chatId}/messages`);
  }
}
