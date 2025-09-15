import React from "react";
import AdminLayout from "../layouts/Adminlayout";
import { Typography, Box } from "@mui/material";

const Orders: React.FC = () => (
  <AdminLayout>
    <Box>
      <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
        Orders
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Manage customer orders here. (Table and actions coming soon!)
      </Typography>
    </Box>
  </AdminLayout>
);

export default Orders;