import React from "react";
import { products } from "../data/products";
import ProductTable from "../components/ProductTable";
import AdminLayout from '../layouts/Adminlayout';
import { Typography, Box } from '@mui/material';

const Products: React.FC = () => {
  return (
<AdminLayout>
    <Box sx={{ mb: 3 }}>
      <Typography variant="h4" fontWeight="bold" color="primary">
        Products
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Manage your product inventory efficiently
      </Typography>
    </Box>
    <ProductTable products={products} />
  </AdminLayout>
  );
};

export default Products;
