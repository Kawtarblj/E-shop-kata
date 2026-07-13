export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface PaymentInfo {
  method: 'card' | 'paypal';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
}

export interface CheckoutOrderItem {
  productId: number;
  quantity: number;
  price: number;
}

export interface CheckoutOrder {
  id: string;
  shippingAddress: ShippingAddress;
  paymentInfo: PaymentInfo;
  items: CheckoutOrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'confirmed' | 'failed';
  createdAt: Date;
}

export type CheckoutStep = 'shipping' | 'payment' | 'review' | 'confirmation';