import React from 'react';
import { Box, AppBar, Toolbar, Typography, Button, IconButton, Avatar, Link, Container } from '@mui/material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Bell, Search } from 'lucide-react';

export default function CustomerLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const navLinks = [
    { title: 'Home', path: '/customer/home' },
    { title: 'My Bookings', path: '/customer/bookings' },
    { title: 'Vehicles', path: '/customer/vehicles' },
    { title: 'Support', path: '/customer/support' },
  ];

  const isActive = (path) => location.pathname === path || (path === '/customer/home' && location.pathname === '/customer/dashboard');

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#F8FAFC' }}>
      {/* Top Navigation Bar */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid #E5E7EB' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: 70 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={() => navigate('/customer/home')}>
              <img src="/logo.png" alt="Moto Service Hub" style={{ height: 32 }} />
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  component="button"
                  onClick={() => navigate(link.path)}
                  underline="none"
                  sx={{
                    color: isActive(link.path) ? 'primary.main' : 'text.secondary',
                    fontWeight: isActive(link.path) ? 600 : 500,
                    fontSize: '0.9rem',
                    '&:hover': { color: 'primary.main' }
                  }}
                >
                  {link.title}
                </Link>
              ))}
            </Box>

            {/* Actions & Profile */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton size="small">
                <Search size={20} color="#64748B" />
              </IconButton>
              <IconButton size="small">
                <Bell size={20} color="#64748B" />
              </IconButton>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 1, cursor: 'pointer' }}>
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.9rem' }}>
                  {user?.customer_name?.charAt(0) || user?.mail?.charAt(0) || 'C'}
                </Avatar>
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                  <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1 }}>
                    {user?.customer_name || 'My Account'}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Main Content Area */}
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Outlet />
        </Container>
      </Box>
      
      {/* Basic Footer */}
      <Box sx={{ bgcolor: 'white', borderTop: '1px solid #E5E7EB', py: 4, mt: 'auto' }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            © 2026 Moto Service Hub. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
