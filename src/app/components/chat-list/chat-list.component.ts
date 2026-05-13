import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ChatService } from '../../services/chat.service';
import { UserService, UserResponse } from '../../services/user.service';
import { AuthStorageService } from '../../services/auth-storage.service';
import { ChatResponse } from '../../models';

@Component({
  selector: 'app-chat-list',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './chat-list.component.html'
})
export class ChatListComponent implements OnInit {
  chats: ChatResponse[] = [];
  users: UserResponse[] = [];
  newChatName = '';
  selectedUsernames: string[] = [];
  error = '';

  constructor(
    private chatService: ChatService,
    private userService: UserService,
    private authStorage: AuthStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadChats();
    const currentUsername = this.authStorage.getUsername();
    this.userService.getUsers().subscribe(users => {
      this.users = users.filter(u => u.username !== currentUsername);
    });
  }

  loadChats(): void {
    this.chatService.getChats().subscribe({
      next: (chats) => this.chats = chats,
      error: () => this.error = 'Failed to load chats'
    });
  }

  toggleUser(username: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.selectedUsernames.push(username);
    } else {
      this.selectedUsernames = this.selectedUsernames.filter(u => u !== username);
    }
  }

  createChat(): void {
    if (!this.newChatName.trim()) return;
    this.chatService.createChat({ name: this.newChatName, memberUsernames: this.selectedUsernames }).subscribe({
      next: () => { this.newChatName = ''; this.selectedUsernames = []; this.loadChats(); },
      error: () => this.error = 'Failed to create chat'
    });
  }

  openChat(chatId: number): void {
    this.router.navigate(['/chats', chatId]);
  }
}
