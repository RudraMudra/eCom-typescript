import React from "react";
import type { Product } from "../types/product";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Typography,
  Chip,
  IconButton,
  Rating,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";

interface ProductTableProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (id: number) => void;
  onView?: (product: Product) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products,
  onEdit,
  onDelete,
  onView,
}) => (
  <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: 8 }}>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Image</TableCell>
          <TableCell>Name</TableCell>
          <TableCell>Brand</TableCell>
          <TableCell>Description</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Stock</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Rating</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id} hover>
            <TableCell>
              <Avatar
                variant="rounded"
                src={product.image}
                alt={product.name}
              />
            </TableCell>
            <TableCell>
              <Typography fontWeight={600}>{product.name}</Typography>
            </TableCell>
            <TableCell>{product.brand}</TableCell>
            <TableCell>{product.description}</TableCell>
            <TableCell>
              <Chip label={`$${product.price}`} color="primary" />
            </TableCell>
            <TableCell>{product.stock}</TableCell>
            <TableCell>
              <Chip label={product.category} color="secondary" />
            </TableCell>
            <TableCell>
              <Rating value={product.rating} precision={0.1} readOnly />
            </TableCell>
            <TableCell align="right">
              <IconButton color="info" onClick={() => onView?.(product)}>
                <InfoIcon />
              </IconButton>
              <IconButton color="primary" onClick={() => onEdit?.(product)}>
                <EditIcon />
              </IconButton>
              <IconButton color="error" onClick={() => onDelete?.(product.id)}>
                <DeleteIcon />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default ProductTable;
