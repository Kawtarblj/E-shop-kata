import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Checkout } from './checkout';
import { CheckoutService } from '../../checkout/services/checkout.service';
import { Router } from '@angular/router';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { provideTranslateService } from '@ngx-translate/core';
import { signal } from '@angular/core';

describe('Checkout', () => {
  let component: Checkout;
  let fixture: ComponentFixture<Checkout>;

  const checkoutServiceMock = {
    setShippingAddress: vi.fn(),
    setPaymentInfo: vi.fn(),

    submitOrder: vi.fn().mockResolvedValue({
      id: 1,
      total: 100,
      items: [],
    }),

    // Signaux comme dans le vrai CheckoutService
    step: signal<'shipping' | 'payment' | 'review' | 'confirmation'>('shipping'),
    processing: signal(false),
    order: signal(null),

    canProceedToPayment: signal(false),
    canProceedToReview: signal(false),

    reset: vi.fn(),
    goToStep: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [Checkout],
      providers: [
        provideTranslateService(),

        {
          provide: CheckoutService,
          useValue: checkoutServiceMock,
        },

        {
          provide: Router,
          useValue: {
            navigate: vi.fn(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Checkout);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });


  it('should initialize shipping form', () => {
    expect(component.shippingForm).toBeDefined();
    expect(component.shippingForm.valid).toBe(false);
  });


  it('should initialize payment form', () => {
    expect(component.paymentForm).toBeDefined();
    expect(component.paymentForm.valid).toBe(false);
  });


  it('should submit shipping form', () => {
    component.shippingForm.setValue({
      fullName: 'Kaoutar Belhaj',
      street: 'Rue Hassan II',
      city: 'Casablanca',
      postalCode: '20000',
      country: 'Morocco',
      phone: '0612345678',
    });

    component.submitShipping();

    expect(checkoutServiceMock.setShippingAddress)
      .toHaveBeenCalled();
  });


  it('should submit payment form', () => {
    component.paymentForm.setValue({
      method: 'card',
      cardNumber: '1234567812345678',
      expiryDate: '12/30',
      cvv: '123',
    });

    component.submitPayment();

    expect(checkoutServiceMock.setPaymentInfo)
      .toHaveBeenCalled();
  });


  it('should confirm order', async () => {
    await component.confirmOrder();

    expect(checkoutServiceMock.submitOrder)
      .toHaveBeenCalled();
  });


  it('should not submit shipping form if invalid', () => {
    component.submitShipping();

    expect(checkoutServiceMock.setShippingAddress)
      .not.toHaveBeenCalled();
  });


  it('should not submit payment form if invalid', () => {
    component.submitPayment();

    expect(checkoutServiceMock.setPaymentInfo)
      .not.toHaveBeenCalled();
  });


  it('should handle submitOrder errors', async () => {
    const error = new Error('Checkout failed');

    checkoutServiceMock.submitOrder
      .mockRejectedValueOnce(error);

    const spy = vi.spyOn(console, 'error')
      .mockImplementation(() => {});

    await component.confirmOrder();

    expect(spy)
      .toHaveBeenCalled();

    spy.mockRestore();
  });

});