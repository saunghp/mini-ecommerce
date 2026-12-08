import * as React from 'react';
import NumberSpinner from '@/components/NumberSpinner';
import { useCartStore } from '@/store/useCartStore';

export default function QuantityButton({ id, quantity }: { id: number; quantity: number }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  return (
    <NumberSpinner
      size="small"
      min={1}
      max={99}
      value={quantity}
      onValueChange={(value) => {
        if (value != null && value >= 1) updateQuantity(id, value);
      }}
    />
  );
}
