import * as React from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useCartStore } from '@/store/useCartStore';
import { colors } from '@/theme/theme';

const MIN = 1;
const MAX = 99;

// Pill-shaped "−  2  +" stepper
export default function QuantityButton({ id, quantity }: { id: number; quantity: number }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: `1px solid ${colors.border}`,
        borderRadius: 999,
        bgcolor: colors.paper,
        p: 0.5,
      }}
    >
      <IconButton
        size="small"
        aria-label="Decrease quantity"
        disabled={quantity <= MIN}
        onClick={() => updateQuantity(id, quantity - 1)}
        sx={{ color: colors.ink }}
      >
        <RemoveIcon fontSize="small" />
      </IconButton>
      <Typography sx={{ minWidth: 32, textAlign: 'center', fontSize: '1.05rem' }} aria-live="polite">
        {quantity}
      </Typography>
      <IconButton
        size="small"
        aria-label="Increase quantity"
        disabled={quantity >= MAX}
        onClick={() => updateQuantity(id, quantity + 1)}
        sx={{ color: colors.ink }}
      >
        <AddIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
