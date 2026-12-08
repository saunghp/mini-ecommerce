import * as React from 'react';
import Box from '@mui/material/Box';
import NumberSpinner from '@/components/NumberSpinner';

export default function QuantityButton() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <NumberSpinner size="small" />
      
    </Box>
  );
}