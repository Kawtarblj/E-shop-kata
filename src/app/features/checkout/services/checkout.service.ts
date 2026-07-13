import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CheckoutOrder, ShippingAddress, PaymentInfo, CheckoutStep } from '../models/checkout.model';
import { CartService } from '../../cart/services/cart.service';

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly currentStep = signal<CheckoutStep>('shipping');
  private readonly shippingAddress = signal<ShippingAddress | null>(null);
  private readonly paymentInfo = signal<PaymentInfo | null>(null);
  private readonly isProcessing = signal(false);
  private readonly lastOrder = signal<CheckoutOrder | null>(null);

  readonly step = this.currentStep.asReadonly();
  readonly processing = this.isProcessing.asReadonly();
  readonly order = this.lastOrder.asReadonly();

  readonly canProceedToPayment = computed(() => this.shippingAddress() !== null);
  readonly canProceedToReview = computed(() => this.paymentInfo() !== null);

  constructor(
    private http: HttpClient,
    private cartService: CartService
  ) {}

  setShippingAddress(address: ShippingAddress): void {
    this.shippingAddress.set(address);
    this.currentStep.set('payment');
  }

  setPaymentInfo(payment: PaymentInfo): void {
    this.paymentInfo.set(payment);
    this.currentStep.set('review');
  }

  goToStep(step: CheckoutStep): void {
    this.currentStep.set(step);
  }

  async submitOrder(): Promise<CheckoutOrder> {
    this.isProcessing.set(true);
    try {
      const order = {
        shippingAddress: this.shippingAddress()!,
        paymentInfo: this.paymentInfo()!,
        items: this.cartService.cartItems().map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total: this.cartService.total()
      };

      const result = await this.http
        .post<CheckoutOrder>('/api/checkout', order)
        .toPromise();

      this.lastOrder.set(result!);
      this.currentStep.set('confirmation');
      this.cartService.clear();
      return result!;
    } finally {
      this.isProcessing.set(false);
    }
  }

  reset(): void {
    this.currentStep.set('shipping');
    this.shippingAddress.set(null);
    this.paymentInfo.set(null);
    this.lastOrder.set(null);
  }
}