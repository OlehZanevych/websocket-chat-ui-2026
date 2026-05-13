import { Component, OnInit, OnDestroy, ElementRef, ViewChild, NgZone } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor, SlicePipe } from '@angular/common';
import { ChatService } from '../../services/chat.service';
import { WebSocketService } from '../../services/websocket.service';
import { MessageResponse } from '../../models';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule, NgFor, SlicePipe],
  templateUrl: './chat.component.html'
})
export class ChatComponent implements OnInit, OnDestroy {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  messages: MessageResponse[] = [];
  newMessage = '';
  private chatId!: number;

  constructor(
    private route: ActivatedRoute,
    private chatService: ChatService,
    private wsService: WebSocketService,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.chatId = +this.route.snapshot.paramMap.get('chatId')!;
    this.chatService.getMessages(this.chatId).subscribe(msgs => {
      this.messages = msgs;
      this.scrollToBottom();
    });
    this.wsService.connect(() => {
      this.wsService.subscribe(this.chatId, (msg) => {
        this.ngZone.run(() => {
          this.messages.push(msg);
          this.scrollToBottom();
        });
      });
    });
  }

  ngOnDestroy(): void {
    this.wsService.unsubscribe(this.chatId);
    this.wsService.disconnect();
  }

  send(): void {
    if (!this.newMessage.trim()) return;
    this.wsService.sendMessage(this.chatId, this.newMessage);
    this.newMessage = '';
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.messagesContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
}
