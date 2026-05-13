export interface UserCredentials {
  username: string;
  password: string;
}

export interface ChatResponse {
  id: number;
  name: string;
  createdAt: string;
}

export interface MessageResponse {
  id: number;
  chatId: number;
  senderUsername: string;
  content: string;
  sentAt: string;
}

export interface CreateChatRequest {
  name: string;
  memberUsernames: string[];
}
