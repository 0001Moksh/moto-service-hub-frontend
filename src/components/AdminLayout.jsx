import React from 'react';
import { Box, AppBar, Toolbar, Typography, IconButton, Avatar, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { 
  LayoutDashboard, Store, ClipboardList, Wallet, Settings, 
  LogOut, Bell, Search, Hexagon, AlertCircle
} from 'lucide-react';
import api from '@/services/api';

const drawerWidth = 260;

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await api.post('/admin/logout');
      logout();
      navigate('/login');
    } catch(e) {
      console.error(e);
      logout();
      navigate('/login');
    }
  };

  const navItems = [
    { text: 'Overview', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
    { text: 'Shops', icon: <Store size={20} />, path: '/admin/verification' },
    { text: 'Bookings', icon: <ClipboardList size={20} />, path: '/admin/bookings' },
    { text: 'Disputes', icon: <AlertCircle size={20} />, path: '/admin/disputes' },
    { text: 'Payouts', icon: <Wallet size={20} />, path: '/admin/payouts' }
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      
      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { 
            width: drawerWidth, 
            boxSizing: 'border-box', 
            bgcolor: '#0F172A', 
            color: 'white',
            borderRight: 'none'
          },
        }}
      >
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
          <img src="/logo.png" alt="MotoServiceHub Logo" style={{ height: '32px', filter: 'brightness(0) invert(1)' }} />
        </Box>
        
        <List sx={{ px: 2, pt: 2, flexGrow: 1 }}>
          <Typography variant="caption" color="#64748B" fontWeight="bold" sx={{ px: 2, mb: 1, display: 'block' }}>OPERATIONS</Typography>
          {navItems.map((item) => (
            <ListItem 
              button 
              key={item.text} 
              onClick={() => navigate(item.path)}
              sx={{ 
                borderRadius: 2, 
                mb: 1,
                bgcolor: location.pathname === item.path ? '#1E293B' : 'transparent',
                color: location.pathname === item.path ? 'white' : '#94A3B8',
                '&:hover': { bgcolor: '#1E293B', color: 'white' }
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: location.pathname === item.path ? 600 : 500, fontSize: '0.9rem' }} />
            </ListItem>
          ))}
          
          <Typography variant="caption" color="#64748B" fontWeight="bold" sx={{ px: 2, mt: 3, mb: 1, display: 'block' }}>PREFERENCES</Typography>
          <ListItem 
            button 
            onClick={() => navigate('/admin/settings')}
            sx={{ 
              borderRadius: 2, mb: 1, 
              bgcolor: location.pathname === '/admin/settings' ? '#1E293B' : 'transparent',
              color: location.pathname === '/admin/settings' ? 'white' : '#94A3B8',
              '&:hover': { bgcolor: '#1E293B', color: 'white' }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}><Settings size={20} /></ListItemIcon>
            <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
          </ListItem>
        </List>
        
        <Box sx={{ p: 3 }}>
          <ListItem 
            button 
            onClick={handleLogout}
            sx={{ 
              borderRadius: 2, color: '#F87171',
              '&:hover': { bgcolor: 'rgba(248,113,113,0.1)' }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}><LogOut size={20} /></ListItemIcon>
            <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
          </ListItem>
        </Box>
      </Drawer>

      {/* Main Content wrapper */}
      <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        
        {/* Top Header */}
        <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid #E5E7EB' }}>
          <Toolbar sx={{ justifyContent: 'space-between', minHeight: '70px !important' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#F1F5F9', px: 2, py: 1, borderRadius: 2, width: 300 }}>
              <Search size={18} color="#64748B" />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>Search shops, users, transactions...</Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton size="small" onClick={() => navigate('/admin/verification?tab=pending')}>
                <Bell size={20} color="#64748B" />
              </IconButton>
              <Divider orientation="vertical" flexItem sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="body2" fontWeight="bold" sx={{ lineHeight: 1 }}>Admin User</Typography>
                  <Typography variant="caption" color="text.secondary">Master Control</Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#F97316', width: 36, height: 36 }}>A</Avatar>
              </Box>
            </Box>
          </Toolbar>
        </AppBar>
        
        {/* Page Content */}
        <Box sx={{ flexGrow: 1, overflow: 'auto', p: 4 }}>
          <Outlet />
        </Box>
        
      </Box>
    </Box>
  );
}
