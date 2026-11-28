"use client"
import { useProductsByCategory } from '@/hooks/useProductsByCategory'
import React from 'react'
import ProductCard from './ProductCard';
import { Product } from '@/types/general-types';

function Products() {
    const {data: productData, isLoading, isError} = useProductsByCategory();
    console.log("Product Data:", productData);
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-center justify-between gap-3 mt-8">
      {
        productData?.products?.map((product: Product, index: number)=>{
            return <React.Fragment key={index}>
                <ProductCard  product={product}/>
            </React.Fragment>
        })
            
      }
    </div>
  )
}

export default Products
