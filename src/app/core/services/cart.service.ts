import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  quantity?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Product[] = [];

  addToCart(product: Product) {
    const item = this.cart.find(p => p.id === product.id);
    if (item) {
      item.quantity! += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter(p => p.id !== productId);
  }

  getCart(): Product[] {
    return this.cart;
  }

  getTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  }

  clearCart() {
    this.cart = [];
  }
}
