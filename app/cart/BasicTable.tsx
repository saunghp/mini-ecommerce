import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import { Quando } from 'next/font/google';
import QuantityButton from './QuantityButton';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';


interface Column {
  id: "Product Details" | "Unit Price" | "Quantity" | "Total Price";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: number) => string;
}

const columns: Column[] = [
  { id: "Product Details", label: "Image", minWidth: 100 },
  { id: "Unit Price", label: "Unit Price", minWidth: 100, align: "right" },
  { id: "Quantity", label: "Quantity", minWidth: 100, align: "right" },
  { id: "Total Price", label: "Total Price", minWidth: 100, align: "right" }
  
];


export default function BasicTable() {
  const cart = useCartStore((state) => state.cart);
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontSize: '1rem'}}>Product</TableCell>
            <TableCell align="right" sx={{ fontSize: '1rem'}}>
              Unit Price
            </TableCell>
            <TableCell align="right" sx={{ fontSize: '1rem'}}>
              Quantity
            </TableCell>
            <TableCell align="right" sx={{ fontSize: '1rem'}}>
              Total Price
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {cart.map((item) => (
            <TableRow
              key={item.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row" sx={{ fontSize: '1rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={100}
                    height={100}
                    style={{ width: 100, height: 100, objectFit: "cover" }}
                  />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="body1">{item.title}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {item.category}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell align="right" sx={{ fontSize: '1rem' }}>
                ${item.price.toFixed(2)}
              </TableCell>
              <TableCell align="right">
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <QuantityButton />
                </Box>
              </TableCell>
              <TableCell align="right" sx={{ fontSize: '1rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
                  ${(item.price * item.quantity).toFixed(2)}
                  <IconButton aria-label="delete" size="small">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
