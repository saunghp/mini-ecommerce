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

export type PaymentMethod = "cod" | "card";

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


export interface Review {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
}

// Full product info from /products/:id (the list only needs the basic Product fields)
export interface ProductDetails extends Product {
    description: string;
    brand?: string;
    rating: number;
    stock: number;
    availabilityStatus: string;
    images: string[];
    shippingInformation: string;
    warrantyInformation: string;
    returnPolicy: string;
    reviews: Review[];
}
