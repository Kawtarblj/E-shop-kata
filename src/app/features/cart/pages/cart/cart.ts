import { CommonModule, Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartPage {
  readonly cart = inject(CartService);
  private readonly location = inject(Location);

  goBack(): void {
    this.location.back();
  }
}
