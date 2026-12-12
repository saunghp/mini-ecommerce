import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import DeleteCartItemButton from '@/components/DeleteCartItemButton';
import { useCartStore } from '@/store/useCartStore';
import QuantityButton from './QuantityButton';
import { colors } from '@/theme/theme';

// List of cart items, one card each.
// Desktop: image | info | stepper | total | trash   (one row)
// Mobile:  image | info                              (row 1)
//          stepper ......... total  trash            (row 2)
export default function CartTable() {
  const cart = useCartStore((state) => state.cart);

  return (
    <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
      {cart.map((item) => (
        <Box
          key={item.id}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '96px 1fr', md: '120px 1fr auto 110px auto' },
            alignItems: 'center',
            columnGap: { xs: 2, md: 3 },
            rowGap: 2,
            p: { xs: 1.5, md: 2 },
            bgcolor: colors.paper,
            border: `1px solid ${colors.border}`,
            borderRadius: '20px',
          }}
        >
          <Box
            sx={{
              position: 'relative',
              aspectRatio: '1 / 1',
              bgcolor: colors.imageBg,
              borderRadius: '14px',
              overflow: 'hidden',
            }}
          >
            <Image src={item.thumbnail} alt={item.title} fill sizes="120px" style={{ objectFit: 'contain', padding: '12%' }} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.muted }}>
              {item.category}
            </Typography>
            <Typography sx={{ fontSize: '1.125rem', my: 0.5 }}>{item.title}</Typography>
            <Typography sx={{ color: colors.muted }}>${item.price} each</Typography>
          </Box>

          {/* On desktop these 3 become their own grid columns ("contents");
              on mobile they form a row across the whole card. */}
          <Box
            sx={{
              gridColumn: { xs: '1 / -1', md: 'auto' },
              display: { xs: 'flex', md: 'contents' },
              alignItems: 'center',
              gap: 2,
            }}
          >
            <QuantityButton id={item.id} quantity={item.quantity} />
            <Typography sx={{ ml: { xs: 'auto', md: 0 }, textAlign: 'right', fontSize: '1.25rem', fontWeight: 700 }}>
              ${(item.price * item.quantity).toFixed(2)}
            </Typography>
            <DeleteCartItemButton id={item.id} title={item.title} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
