import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TicketItem } from '../ticket-item/ticket-item';

@Component({
  selector: 'app-checkout',
  imports: [TicketItem],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checkout {
  readonly quantity = signal(1);
  readonly statusMessage = signal('Aguardando finalização...');

  handleCancellationRequest(): void {
    this.statusMessage.set('O usuário solicitou o cancelamento da compra!');
  }
}
