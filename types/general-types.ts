export interface Product {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    category: string;
}

export interface CartTtem extends Product{
    quantity: number;
}