import React, { useState } from "react";
import { recentOrders, type Order } from "../data/recentOrders";
import {
  Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Chip,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import DeleteIcon from "@mui/icons-material/Delete";

const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "Completed": return "success";
    case "Pending": return "warning";
    case "Cancelled": return "error";
    default: return "default";
  }
};

const RecentOrdersTable: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <>
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" fontWeight={600} color="primary" gutterBottom>
          Recent Orders
        </Typography>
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
            {recentOrders.map(order => (
              <TableRow key={order.id} hover>
                <TableCell>{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>${order.amount}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>
                  <Chip label={order.status} color={getStatusColor(order.status)} variant="filled" />
                </TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => setSelectedOrder(order)}>
                    <InfoIcon />
                  </IconButton>
                  <IconButton color="error">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
      <Dialog open={!!selectedOrder} onClose={() => setSelectedOrder(null)}>
        <DialogTitle>Order Details</DialogTitle>
        <DialogContent>
          {selectedOrder && (
            <>
              <Typography><strong>ID:</strong> {selectedOrder.id}</Typography>
              <Typography><strong>Customer:</strong> {selectedOrder.customer}</Typography>
              <Typography><strong>Amount:</strong> ${selectedOrder.amount}</Typography>
              <Typography><strong>Date:</strong> {selectedOrder.date}</Typography>
              <Typography>
                <strong>Status:</strong>
                <Chip label={selectedOrder.status} color={getStatusColor(selectedOrder.status)} sx={{ ml: 1 }} />
              </Typography>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedOrder(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default RecentOrdersTable;