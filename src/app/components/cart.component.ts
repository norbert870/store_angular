import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../core/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [CommonModule],
  template: `
    <h2>Your Cart</h2>
    <div *ngIf="cartService.getCart().length; else empty">
     <div *ngFor="let item of cartService.getCart()" class="cart-item">
        <span class="product-name">{{ item.name }}</span>
        <span class="product-quantity">x{{ item.quantity }}</span>
        <span class="product-price">{{ item.price * (item.quantity || 1) }} PLN</span>
        <button (click)="cartService.removeFromCart(item.id)">Remove</button>
        </div>

        <p class="cart-total">Total: {{ cartService.getTotal() }} PLN</p>
        <button class="clear-cart-btn" (click)="cartService.clearCart()">Clear Cart</button>
    </div>
    <ng-template #empty>
      <p>Your cart is empty</p>
    </ng-template>
  `,
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  constructor(public cartService: CartService) {}
}
