export interface Product {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    category: string;
}

export interface CartItem extends Product{
    quantity: number;
}

export interface ShippingInfo {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
}

export type PaymentMethod = "cod" | "bank";

export interface Order {
    id: string;
    createdAt: string;
    items: CartItem[];
    shipping: ShippingInfo;
    paymentMethod: PaymentMethod;
    subtotal: number;
    shippingFee: number;
    total: number;
}
