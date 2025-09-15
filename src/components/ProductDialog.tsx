import React from "react";
import type { Product } from "../types/product";
import { Dialog, DialogTitle, DialogContent, Typography, Box, Chip, Rating, DialogActions, Button } from "@mui/material";

const ProductDialog: React.FC<{ product: Product | null; onClose: () => void }> = ({ product, onClose }) => (
  <Dialog open={!!product} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle>Product Details</DialogTitle>
    <DialogContent>
      {product && (
        <>
          <Box display="flex" gap={2} alignItems="center">
            <img src={product.image} alt={product.name} style={{ width: 64, height: 64, borderRadius: 8 }} />
            <Typography variant="h6">{product.name}</Typography>
            <Chip label={product.category} color="secondary" />
          </Box>
          <Typography mt={2}><strong>Brand:</strong> {product.brand}</Typography>
          <Typography><strong>Description:</strong> {product.description}</Typography>
          <Typography><strong>Price:</strong> ${product.price}</Typography>
          <Typography><strong>Stock:</strong> {product.stock}</Typography>
          <Typography><strong>Rating:</strong> <Rating value={product.rating} precision={0.1} readOnly /></Typography>
        </>
      )}
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Close</Button>
    </DialogActions>
  </Dialog>
);

export default ProductDialog;