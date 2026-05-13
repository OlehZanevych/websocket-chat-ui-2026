# WebSocket Chat — Frontend

Angular application demonstrating real-time chat with WebSocket (STOMP over SockJS), JWT authentication, and multi-user support.

## Technologies

- Angular 19.2 (standalone components)
- SockJS + STOMP.js for WebSocket communication
- RxJS
- TypeScript 5.7

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
npm install
```

## Running

```bash
ng serve
```

The app starts on `http://localhost:4200`. Make sure the backend is running on `http://localhost:8080`.

## Features

- **Authentication** — Sign in / Register with JWT token stored in localStorage
- **Chat list** — View your chats, create new chats with selected members
- **Real-time messaging** — Messages appear instantly via WebSocket
- **Auto-reconnect** — WebSocket reconnects automatically on disconnect

## Project Structure

```
src/app/
├── components/
│   ├── sign-in/          # Sign in page
│   ├── register/         # Registration page
│   ├── chat-list/        # Chat list with create chat form
│   └── chat/             # Chat view with real-time messages
├── interceptors/
│   └── auth.interceptor.ts   # Attaches JWT to HTTP requests
├── services/
│   ├── auth.service.ts           # Sign in / register API calls
│   ├── auth-storage.service.ts   # JWT token storage (localStorage)
│   ├── chat.service.ts           # Chat & message API calls
│   ├── user.service.ts           # User list API call
│   └── websocket.service.ts      # STOMP/SockJS connection management
├── app.component.ts       # Root component with navigation
├── app.config.ts          # App configuration with interceptor
├── app.routes.ts          # Route definitions
└── models.ts              # TypeScript interfaces
```

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/sign-in` | SignInComponent | Login page |
| `/register` | RegisterComponent | Registration page |
| `/chats` | ChatListComponent | List of chats + create form |
| `/chats/:chatId` | ChatComponent | Chat messages + send |
