import { CommonModule, Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartPage {
  readonly cart = inject(CartService);
  private readonly location = inject(Location);

  goBack(): void {
    this.location.back();
  }

  onCheckout(): void {
    
    alert('Procédure de paiement à implémenter');
  }
}
