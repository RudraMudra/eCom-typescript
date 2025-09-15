import React from "react";
import AdminLayout from "../layouts/Adminlayout";
import { Box, Typography, Paper } from "@mui/material";
import Grid from "@mui/material/Grid";
import SalesChart from "../components/salesChart";
import RecentOrdersTable from "../components/RecentOrdersTable";

const stats = [
  { label: "Total Orders", value: 1203 },
  { label: "Total Revenue", value: "$53,200" },
  { label: "Active Customers", value: 432 },
];

const Dashboard: React.FC = () => (
  <AdminLayout>
    <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
      Dashboard
    </Typography>
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {stats.map((stat) => (
        <Grid item xs={12} sm={4} key={stat.label}>
          <Paper sx={{ p: 3, textAlign: "center", boxShadow: 4, borderRadius: 3 }}>
            <Typography variant="h6" color="text.secondary">
              {stat.label}
            </Typography>
            <Typography variant="h5" fontWeight={700} color="primary">
              {stat.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
    <SalesChart />
    <Box sx={{ mt: 4 }}>
      <RecentOrdersTable />
    </Box>
  </AdminLayout>
);

export default Dashboard;