import { Component } from '@angular/core';
import { ProductListComponent } from './components/product-list.component';
import { CartComponent } from './components/cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, CartComponent],
  template: `
    <h1>Mini Shop</h1>
    <div class="main">
      <app-product-list></app-product-list>
      <app-cart></app-cart>
    </div>
  `,
  styleUrls: ['./app.css']
})
export class App {}
