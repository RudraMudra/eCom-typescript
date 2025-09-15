import React from "react";
import { salesData } from "../data/salesData";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Paper, Typography, Box } from "@mui/material";


const SalesChart: React.FC = () => (
  <Paper sx={{ p: 3, mb: 4, borderRadius: 3, boxShadow: 3 }}>
    <Typography variant="h6" fontWeight={600} color="primary" gutterBottom>
      Monthly Sales Trend
    </Typography>
    <Box sx={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <LineChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#1976d2" strokeWidth={3} dot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);

export default SalesChart;