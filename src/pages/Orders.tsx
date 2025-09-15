import React, { useState } from "react";
import AdminLayout from "../layouts/Adminlayout";
import { recentOrders, type Order } from "../data/recentOrders";
import {
  Typography, Box, Paper, Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Chip, Dialog, DialogTitle, DialogContent, DialogActions, Button, Select, MenuItem, Divider
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import DeleteIcon from "@mui/icons-material/Delete";

// Extend your Order type as needed:
type ExtendedOrder = Order & {
  email?: string;
  phone?: string;
  address?: string;
  paymentMethod?: string;
  items?: Array<{ name: string; qty: number; price: number }>;
  notes?: string;
};

// Example: enrich orders with more details for demo purposes
const demoOrders: ExtendedOrder[] = recentOrders.map(o => ({
  ...o,
  email: `${o.customer.split(" ").join(".").toLowerCase()}@example.com`,
  phone: "9876543210",
  address: "221B Baker Street, London",
  paymentMethod: "Credit Card",
  items: [
    { name: "Product 1", qty: 1, price: 99 },
    { name: "Product 2", qty: 2, price: 50 }
  ],
  notes: o.status === "Pending" ? "Urgent shipment requested." : ""
}));

const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "Completed": return "success";
    case "Pending": return "warning";
    case "Cancelled": return "error";
    default: return "default";
  }
};

const statusOptions: Order["status"][] = ["Pending", "Completed", "Cancelled"];

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<ExtendedOrder[]>(demoOrders);
  const [selectedOrder, setSelectedOrder] = useState<ExtendedOrder | null>(null);

  const handleStatusChange = (id: number, status: Order["status"]) => {
    setOrders(orders =>
      orders.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  const handleDelete = (id: number) => {
    setOrders(orders => orders.filter(order => order.id !== id));
    setSelectedOrder(null);
  };

  return (
    <AdminLayout>
      <Box>
        <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
          Orders
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
          Manage customer orders here.
        </Typography>
        <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map(order => (
                <TableRow key={order.id} hover>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>${order.amount}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Select
                      value={order.status}
                      onChange={e => handleStatusChange(order.id, e.target.value as Order["status"])}
                      size="small"
                      sx={{ minWidth: 120 }}
                    >
                      {statusOptions.map(status => (
                        <MenuItem key={status} value={status}>{status}</MenuItem>
                      ))}
                    </Select>
                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                      sx={{ ml: 1 }}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => setSelectedOrder(order)}>
                      <InfoIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(order.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
        <Dialog open={!!selectedOrder} onClose={() => setSelectedOrder(null)} maxWidth="sm" fullWidth>
          <DialogTitle>Order Details</DialogTitle>
          <DialogContent>
            {selectedOrder && (
              <>
                <Typography><strong>ID:</strong> {selectedOrder.id}</Typography>
                <Typography><strong>Customer:</strong> {selectedOrder.customer}</Typography>
                <Typography><strong>Email:</strong> {selectedOrder.email}</Typography>
                <Typography><strong>Phone:</strong> {selectedOrder.phone}</Typography>
                <Typography><strong>Address:</strong> {selectedOrder.address}</Typography>
                <Typography><strong>Payment Method:</strong> {selectedOrder.paymentMethod}</Typography>
                <Typography><strong>Amount:</strong> ${selectedOrder.amount}</Typography>
                <Typography><strong>Date:</strong> {selectedOrder.date}</Typography>
                <Typography>
                  <strong>Status:</strong>
                  <Chip label={selectedOrder.status} color={getStatusColor(selectedOrder.status)} sx={{ ml: 1 }} />
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle1" fontWeight={600}>Items</Typography>
                {selectedOrder.items && selectedOrder.items.map((item, idx) => (
                  <Box key={idx} sx={{ mb: 1, pl: 1 }}>
                    • {item.name} — Qty: {item.qty}, Price: ${item.price}
                  </Box>
                ))}
                {selectedOrder.notes && (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Typography color="warning.main"><strong>Notes:</strong> {selectedOrder.notes}</Typography>
                  </>
                )}
              </>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedOrder(null)}>Close</Button>
            {selectedOrder && (
              <Button color="error" onClick={() => handleDelete(selectedOrder.id)}>
                Delete
              </Button>
            )}
          </DialogActions>
        </Dialog>
      </Box>
    </AdminLayout>
  );
};

export default Orders;