import React from "react";
import type { Product } from "../types/product";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Avatar, Typography, Chip
} from '@mui/material';

interface ProductTableProps {
  products: Product[];
}

const ProductTable: React.FC<ProductTableProps> = ({ products }) => (
  <TableContainer component={Paper} sx={{ boxShadow: 3, maxWidth: 900, margin: 'auto', mt: 4 }}>
    <Table>
      <TableHead>
        <TableRow sx={{ backgroundColor: '#1976d2' }}>
          <TableCell sx={{ color: '#fff' }}>Image</TableCell>
          <TableCell sx={{ color: '#fff' }}>Name</TableCell>
          <TableCell sx={{ color: '#fff' }}>Price</TableCell>
          <TableCell sx={{ color: '#fff' }}>Stock</TableCell>
          <TableCell sx={{ color: '#fff' }}>Category</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {products.map(product => (
          <TableRow key={product.id} hover>
            <TableCell>
              <Avatar variant="rounded" src={product.image} alt={product.name} />
            </TableCell>
            <TableCell>
              <Typography variant="subtitle1" fontWeight="bold">
                {product.name}
              </Typography>
            </TableCell>
            <TableCell>
              <Chip label={`$${product.price}`} color="primary" />
            </TableCell>
            <TableCell>
              <Typography color={product.stock < 10 ? 'error' : 'textPrimary'}>
                {product.stock}
              </Typography>
            </TableCell>
            <TableCell>
              <Chip label={product.category} color="secondary" variant="outlined" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default ProductTable;
