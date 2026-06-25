import React, { useState } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Grid,
  Divider,
  Avatar,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import GroupIcon from '@mui/icons-material/Group';
import PercentIcon from '@mui/icons-material/Percent';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';

import KpiCard from './components/KpiCard';
import RevenueChart from './components/RevenueChart';
import TrafficPieChart from './components/TrafficPieChart';
import SalesBarChart from './components/SalesBarChart';
import UserActivityChart from './components/UserActivityChart';
import OrdersTable from './components/OrdersTable';
import { kpiData } from './data/mockData';

const drawerWidth = 260;

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#e3f2fd',
    },
    background: {
      default: '#f5f7fa',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          transition: 'box-shadow 0.3s ease',
          '&:hover': {
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        },
      },
    },
  },
});

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon /> },
  { text: 'Orders', icon: <ShoppingCartIcon /> },
  { text: 'Customers', icon: <PeopleIcon /> },
  { text: 'Analytics', icon: <BarChartIcon /> },
  { text: 'Settings', icon: <SettingsIcon /> },
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('Dashboard');
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>D</Avatar>
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
          DataViz
        </Typography>
      </Box>
      <Divider />
      <List sx={{ px: 1, mt: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={selectedMenu === item.text}
              onClick={() => setSelectedMenu(item.text)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  backgroundColor: 'primary.light',
                  '&:hover': {
                    backgroundColor: 'primary.light',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: selectedMenu === item.text ? 'primary.main' : 'text.secondary' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: selectedMenu === item.text ? 600 : 400,
                  color: selectedMenu === item.text ? 'primary.main' : 'text.primary',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <AppBar
          position="fixed"
          color="inherit"
          sx={{
            width: { md: `calc(100% - ${drawerWidth}px)` },
            ml: { md: `${drawerWidth}px` },
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
              Dashboard
            </Typography>
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
            <Avatar sx={{ ml: 1, width: 32, height: 32, bgcolor: 'primary.main' }}>K</Avatar>
          </Toolbar>
        </AppBar>

        <Box
          component="nav"
          sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        >
          <Drawer
            variant={isMobile ? 'temporary' : 'permanent'}
            open={isMobile ? mobileOpen : true}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
                borderRight: '1px solid #e0e0e0',
              },
            }}
          >
            {drawer}
          </Drawer>
        </Box>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: { md: `calc(100% - ${drawerWidth}px)` },
            mt: '64px',
            minHeight: 'calc(100vh - 64px)',
          }}
        >
          {/* KPI Cards */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} lg={3}>
              <KpiCard
                title="Total Revenue"
                value={kpiData.totalRevenue.value}
                change={kpiData.totalRevenue.change}
                positive={kpiData.totalRevenue.positive}
                icon={AttachMoneyIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <KpiCard
                title="Total Orders"
                value={kpiData.totalOrders.value}
                change={kpiData.totalOrders.change}
                positive={kpiData.totalOrders.positive}
                icon={ShoppingCartIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <KpiCard
                title="Active Users"
                value={kpiData.activeUsers.value}
                change={kpiData.activeUsers.change}
                positive={kpiData.activeUsers.positive}
                icon={GroupIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <KpiCard
                title="Conversion Rate"
                value={kpiData.conversionRate.value}
                change={kpiData.conversionRate.change}
                positive={kpiData.conversionRate.positive}
                icon={PercentIcon}
              />
            </Grid>
          </Grid>

          {/* Charts Row 1 */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} lg={8}>
              <RevenueChart />
            </Grid>
            <Grid item xs={12} lg={4}>
              <TrafficPieChart />
            </Grid>
          </Grid>

          {/* Charts Row 2 */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} lg={6}>
              <SalesBarChart />
            </Grid>
            <Grid item xs={12} lg={6}>
              <UserActivityChart />
            </Grid>
          </Grid>

          {/* Orders Table */}
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <OrdersTable />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
