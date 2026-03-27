import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-ticket-item',
  imports: [],
  templateUrl: './ticket-item.html',
  styleUrl: './ticket-item.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketItem {
  readonly eventName = input.required<string>();
  readonly quantity = model(1);
  readonly cancellationRequested = output<void>();

  increaseQuantity(): void {
    this.quantity.update((currentQuantity) => currentQuantity + 1);
  }

  decreaseQuantity(): void {
    this.quantity.update((currentQuantity) => Math.max(1, currentQuantity - 1));
  }

  requestCancellation(): void {
    this.cancellationRequested.emit();
  }

  searchCoupon(event: Event): void {
    const inputElement = event.target as HTMLInputElement | null;
    const coupon = inputElement?.value?.trim() ?? '';
    alert(`Buscando cupom: ${coupon}`);
  }
}
