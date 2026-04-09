import React, { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemIcon, ListItemText, AppBar, Toolbar, IconButton, Typography, Avatar, InputBase, Badge } from '@mui/material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Wallet, Settings, Users, Bell, HelpCircle, Search, Menu } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const drawerWidth = 260;

export default function OwnerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();
  
  // Safe extraction of shop ID for nested routes
  const shopId = user?.shop?.shop_id || 1; 

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: `/shop/${shopId}/dashboard` },
    { text: 'Bookings', icon: <CalendarDays size={20} />, path: `/shop/${shopId}/bookings` },
    { text: 'Customer Directory', icon: <Users size={20} />, path: `/shop/${shopId}/customers` },
    { text: 'Earnings', icon: <Wallet size={20} />, path: `/shop/${shopId}/earnings` },
    { text: 'Profile & Settings', icon: <Settings size={20} />, path: `/shop/${shopId}/profile` },
  ];

  const drawer = (
    <Box sx={{ bgcolor: '#161C24', height: '100%', color: '#fff', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <img src="/logo.png" alt="Logo" style={{ width: 40, height: 40, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
        <Box>
          <Typography variant="h6" fontWeight="bold" sx={{ color: 'white', lineHeight: 1.2 }}>MotoService</Typography>
          <Typography variant="caption" sx={{ color: '#919EAB' }}>Garage Management</Typography>
        </Box>
      </Box>
      <List sx={{ px: 2, flex: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname.includes(item.path);
          return (
            <ListItem 
              button 
              key={item.text} 
              onClick={() => navigate(item.path)}
              sx={{
                mb: 1,
                borderRadius: 2,
                bgcolor: isActive ? 'primary.main' : 'transparent',
                color: isActive ? '#fff' : '#919EAB',
                '&:hover': {
                  bgcolor: isActive ? 'primary.main' : 'rgba(255,255,255,0.08)',
                  color: '#fff',
                }
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: isActive ? 600 : 500 }} />
            </ListItem>
          )
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', bgcolor: '#F9FAFB', minHeight: '100vh' }}>
      <AppBar 
        position="fixed" 
        elevation={0}
        sx={{ 
          width: { md: `calc(100% - ${drawerWidth}px)` }, 
          ml: { md: `${drawerWidth}px` },
          bgcolor: 'white',
          borderBottom: '1px solid #E5E7EB',
          color: 'text.primary'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <Menu />
            </IconButton>
            <Typography variant="h6" fontWeight="bold" sx={{ mr: 4, display: { xs: 'none', sm: 'block' } }}>
              MotoService Hub
            </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              bgcolor: '#F3F4F6', 
              borderRadius: 2, 
              px: 2, 
              py: 0.5,
              width: { xs: 200, sm: 350 } 
            }}>
              <Search size={18} color="#6B7280" />
              <InputBase 
                placeholder="Search booking ID, customer or car model..." 
                sx={{ ml: 1, flex: 1, fontSize: '0.875rem' }} 
              />
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton size="small">
              <Badge variant="dot" color="error">
                <Bell size={20} />
              </Badge>
            </IconButton>
            <IconButton size="small">
              <HelpCircle size={20} />
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, borderLeft: '1px solid #E5E7EB', pl: 2, ml: 1 }}>
              <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="subtitle2" fontWeight="bold" lineHeight={1.2}>
                  {user?.owner_name || 'Owner Name'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Service Director
                </Typography>
              </Box>
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main' }}>
                {user?.owner_name?.charAt(0) || 'O'}
              </Avatar>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, pt: 10, width: { md: `calc(100% - ${drawerWidth}px)` } }}>
        <Outlet />
      </Box>
    </Box>
  );
}
