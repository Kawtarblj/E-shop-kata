import { CommonModule, Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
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
  private readonly router = inject(Router);

  goBack(): void {
    this.location.back();
  }

  onCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}