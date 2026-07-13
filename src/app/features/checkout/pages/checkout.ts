import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CheckoutService } from '../../checkout/services/checkout.service';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule ,RouterLink, TranslatePipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  checkoutService = inject(CheckoutService);

  shippingForm = this.fb.group({//
    fullName: ['', Validators.required],
    street: ['', Validators.required],
    city: ['', Validators.required],
    postalCode: ['', Validators.required],
    country: ['', Validators.required],
    phone: ['', Validators.required]
  });

  paymentForm = this.fb.group({
    method: ['card', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
    expiryDate: ['', Validators.required],
    cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
  });

  submitShipping(): void {
    if (this.shippingForm.valid) {
      this.checkoutService.setShippingAddress(this.shippingForm.value as any);
    }
  }

  submitPayment(): void {
    if (this.paymentForm.valid) {
      this.checkoutService.setPaymentInfo(this.paymentForm.value as any);
    }
  }

  async confirmOrder(): Promise<void> {
    try {
      await this.checkoutService.submitOrder();
    } catch (err) {
      console.error('Checkout failed', err);
    }
  }
  
}