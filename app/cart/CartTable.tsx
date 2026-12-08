import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import { Box, Typography, Tooltip } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useCartStore } from '@/store/useCartStore';
import QuantityButton from './QuantityButton';

const headSx = {
  fontSize: '0.75rem',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: 'text.secondary',
  bgcolor: 'grey.50',
  py: 1.5,
} as const;

export default function CartTable() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  return (
    <TableContainer
      component={Paper}
      variant="outlined"
      sx={{ flex: 1, minWidth: 0, borderRadius: 2 }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="cart items">
        <TableHead>
          <TableRow>
            <TableCell sx={headSx}>Product</TableCell>
            <TableCell align="right" sx={headSx}>Price</TableCell>
            <TableCell align="center" sx={headSx}>Quantity</TableCell>
            <TableCell align="right" sx={headSx}>Total</TableCell>
            <TableCell sx={{ ...headSx, width: 56 }} />
          </TableRow>
        </TableHead>
        <TableBody>
          {cart.map((item) => (
            <TableRow
              key={item.id}
              hover
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      flexShrink: 0,
                      borderRadius: 1.5,
                      bgcolor: 'grey.100',
                      overflow: 'hidden',
                    }}
                  >
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={72}
                      height={72}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 500 }}>{item.title}</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ textTransform: 'capitalize' }}
                    >
                      {item.category}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell align="right" sx={{ color: 'text.secondary' }}>
                ${item.price.toFixed(2)}
              </TableCell>
              <TableCell align="center">
                <Box sx={{ display: 'inline-flex' }}>
                  <QuantityButton id={item.id} quantity={item.quantity} />
                </Box>
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </TableCell>
              <TableCell align="center">
                <Tooltip title="Remove">
                  <IconButton
                    aria-label={`Remove ${item.title}`}
                    size="small"
                    onClick={() => removeFromCart(item.id)}
                    sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
