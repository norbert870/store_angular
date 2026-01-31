import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, Product } from '../core/services/cart.service';
import { ProductItemComponent } from './product-item.component';

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports: [CommonModule, ProductItemComponent],
  template: `
    <h2>Products</h2>
    <div class="products">
      <app-product-item
        *ngFor="let product of products"
        [product]="product"
        (add)="cartService.addToCart(product)">
      </app-product-item>
    </div>
  `,
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, name: 'Laptop', price: 3500 },
    { id: 2, name: 'Smartphone', price: 1500 },
    { id: 3, name: 'Headphones', price: 250 },
    { id: 4, name: 'Keyboard', price: 150 },
  ];

  constructor(public cartService: CartService) {}
}
