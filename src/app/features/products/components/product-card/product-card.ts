import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule,TranslatePipe ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  product = input.required<Product>();

  add = output<Product>();

  addToCart(): void {
    this.add.emit(this.product());
  }
}
