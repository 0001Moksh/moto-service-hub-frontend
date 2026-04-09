import React from 'react';
import { Box, Typography } from '@mui/material';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';

export default function AdminDashboard() {
  const { user, logout } = useAuthStore();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Platform Admin Dashboard
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Superuser access for {user?.mail || 'Admin'}
      </Typography>
      <Button onClick={logout} color="error">
        Logout
      </Button>
    </Box>
  );
}
