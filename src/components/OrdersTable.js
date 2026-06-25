import React from 'react';
import { Card, CardContent, Typography, Chip } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { ordersTableData } from '../data/mockData';

const getStatusColor = (status) => {
  switch (status) {
    case 'Delivered':
      return 'success';
    case 'Shipped':
      return 'info';
    case 'Processing':
      return 'warning';
    default:
      return 'default';
  }
};

const columns = [
  { field: 'orderId', headerName: 'Order ID', width: 120 },
  { field: 'customer', headerName: 'Customer', width: 160 },
  { field: 'product', headerName: 'Product', width: 160 },
  {
    field: 'amount',
    headerName: 'Amount',
    width: 120,
    renderCell: (params) => `$${params.value.toFixed(2)}`,
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value)}
        size="small"
        variant="outlined"
      />
    ),
  },
  { field: 'date', headerName: 'Date', width: 120 },
];

function OrdersTable() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          Recent Orders
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Latest order transactions
        </Typography>
        <div style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={ordersTableData}
            columns={columns}
            pageSize={5}
            rowsPerPageOptions={[5, 10]}
            disableSelectionOnClick
            sx={{
              border: 'none',
              '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #f0f0f0',
              },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f5f5f5',
                borderBottom: 'none',
              },
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default OrdersTable;
