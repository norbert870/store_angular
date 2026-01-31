import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../core/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-product-item',
  imports: [CommonModule],
  template: `
    <div class="product-card">
      <h3>{{ product.name }}</h3>
      <p>Price: {{ product.price }} PLN</p>
      <button (click)="add.emit()">Add to Cart</button>
    </div>
  `,
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent {
  @Input() product!: Product;
  @Output() add = new EventEmitter<void>();
}
