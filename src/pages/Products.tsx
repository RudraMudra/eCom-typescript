import React, { useState } from "react";
import { products as initialProducts } from "../data/products";
import ProductTable from "../components/ProductTable";
import AdminLayout from '../layouts/Adminlayout';
import ProductDialog from "../components/ProductDialog";
import { Typography, Box, Button } from '@mui/material';

const Products: React.FC = () => {
  const [products] = useState(initialProducts);
  const [viewProduct, setViewProduct] = useState(null);
  return (
    <AdminLayout>
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          Products
        </Typography>
        <Button variant="contained" color="primary">Add Product</Button>
      </Box>
      <ProductTable
        products={products}
        onView={setViewProduct}
        // Implement onEdit, onDelete handlers as needed
      />
      <ProductDialog product={viewProduct} onClose={() => setViewProduct(null)} />
    </AdminLayout>
  );
};


export default Products;
