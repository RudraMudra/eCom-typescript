import React from "react";
import { recentOrders, type Order } from "../data/recentOrders";
import { Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Chip } from "@mui/material";

const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "Completed": return "success";
    case "Pending": return "warning";
    case "Cancelled": return "error";
    default: return "default";
  }
};

const RecentOrdersTable: React.FC = () => (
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
              <Chip label={order.status} color={getStatusColor(order.status)} variant="outlined" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Paper>
);

export default RecentOrdersTable;