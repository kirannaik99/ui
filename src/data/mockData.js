// Mock data for the dashboard

export const revenueData = [
  { month: 'Jan', revenue: 4000, profit: 2400, expenses: 1600 },
  { month: 'Feb', revenue: 3000, profit: 1398, expenses: 1602 },
  { month: 'Mar', revenue: 5000, profit: 3800, expenses: 1200 },
  { month: 'Apr', revenue: 4780, profit: 3908, expenses: 872 },
  { month: 'May', revenue: 5890, profit: 4800, expenses: 1090 },
  { month: 'Jun', revenue: 6390, profit: 3800, expenses: 2590 },
  { month: 'Jul', revenue: 7490, profit: 4300, expenses: 3190 },
  { month: 'Aug', revenue: 6200, profit: 3600, expenses: 2600 },
  { month: 'Sep', revenue: 7800, profit: 5200, expenses: 2600 },
  { month: 'Oct', revenue: 8100, profit: 5800, expenses: 2300 },
  { month: 'Nov', revenue: 7200, profit: 4900, expenses: 2300 },
  { month: 'Dec', revenue: 9400, profit: 6100, expenses: 3300 },
];

export const trafficData = [
  { name: 'Direct', value: 4344, color: '#1976d2' },
  { name: 'Social', value: 3321, color: '#9c27b0' },
  { name: 'Referral', value: 2100, color: '#ed6c02' },
  { name: 'Organic', value: 5435, color: '#2e7d32' },
];

export const salesByCategory = [
  { category: 'Electronics', sales: 12400 },
  { category: 'Clothing', sales: 8900 },
  { category: 'Food', sales: 6500 },
  { category: 'Books', sales: 4300 },
  { category: 'Sports', sales: 7800 },
  { category: 'Home', sales: 9200 },
];

export const userActivityData = [
  { day: 'Mon', active: 2400, new: 400 },
  { day: 'Tue', active: 1398, new: 300 },
  { day: 'Wed', active: 9800, new: 500 },
  { day: 'Thu', active: 3908, new: 450 },
  { day: 'Fri', active: 4800, new: 600 },
  { day: 'Sat', active: 3800, new: 380 },
  { day: 'Sun', active: 4300, new: 430 },
];

export const ordersTableData = [
  { id: 1, orderId: 'ORD-001', customer: 'Alice Johnson', product: 'Laptop Pro', amount: 1299.99, status: 'Delivered', date: '2024-01-15' },
  { id: 2, orderId: 'ORD-002', customer: 'Bob Smith', product: 'Wireless Mouse', amount: 49.99, status: 'Shipped', date: '2024-01-16' },
  { id: 3, orderId: 'ORD-003', customer: 'Carol Davis', product: 'Monitor 4K', amount: 599.99, status: 'Processing', date: '2024-01-17' },
  { id: 4, orderId: 'ORD-004', customer: 'David Wilson', product: 'Keyboard RGB', amount: 129.99, status: 'Delivered', date: '2024-01-18' },
  { id: 5, orderId: 'ORD-005', customer: 'Eva Martinez', product: 'Headphones NC', amount: 299.99, status: 'Shipped', date: '2024-01-19' },
  { id: 6, orderId: 'ORD-006', customer: 'Frank Brown', product: 'USB Hub', amount: 39.99, status: 'Processing', date: '2024-01-20' },
  { id: 7, orderId: 'ORD-007', customer: 'Grace Lee', product: 'Webcam HD', amount: 79.99, status: 'Delivered', date: '2024-01-21' },
  { id: 8, orderId: 'ORD-008', customer: 'Henry Taylor', product: 'SSD 1TB', amount: 109.99, status: 'Shipped', date: '2024-01-22' },
  { id: 9, orderId: 'ORD-009', customer: 'Ivy Chen', product: 'Tablet Pro', amount: 799.99, status: 'Delivered', date: '2024-01-23' },
  { id: 10, orderId: 'ORD-010', customer: 'Jack Anderson', product: 'Smart Watch', amount: 349.99, status: 'Processing', date: '2024-01-24' },
];

export const kpiData = {
  totalRevenue: { value: '$84,250', change: '+12.5%', positive: true },
  totalOrders: { value: '1,284', change: '+8.2%', positive: true },
  activeUsers: { value: '23,456', change: '+15.3%', positive: true },
  conversionRate: { value: '3.24%', change: '-0.4%', positive: false },
};
