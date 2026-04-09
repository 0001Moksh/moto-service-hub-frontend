import React from 'react';
import { Box, Typography } from '@mui/material';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';

export default function CustomerDashboard() {
  const { user, logout } = useAuthStore();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Customer Dashboard
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Welcome back, {user?.name || user?.mail || 'Customer'}!
      </Typography>
      <Button onClick={logout} color="error">
        Logout
      </Button>
    </Box>
  );
}
