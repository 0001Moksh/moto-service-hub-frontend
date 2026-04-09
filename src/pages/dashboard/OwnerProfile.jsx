import React from 'react';
import { Box, Typography, Card, CardContent, Grid, TextField, Button, Avatar } from '@mui/material';
import { Camera, Save } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export default function OwnerProfile() {
  const { user } = useAuthStore();
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">Shop Settings</Typography>
        <Typography variant="body2" color="text.secondary">Manage your garage profile and configurations.</Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)', textAlign: 'center' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ position: 'relative', width: 100, height: 100, mx: 'auto', mb: 2 }}>
                <Avatar sx={{ width: 100, height: 100, bgcolor: 'primary.main', fontSize: '2rem' }}>
                  {user?.shop?.shop_name?.charAt(0) || 'G'}
                </Avatar>
                <IconButton sx={{ position: 'absolute', bottom: 0, right: 0, bgcolor: 'white', border: '1px solid #e5e7eb', p: 0.5, '&:hover': { bgcolor: '#f3f4f6' } }}>
                  <Camera size={16} color="#4285F4" />
                </IconButton>
              </Box>
              <Typography variant="h6" fontWeight="bold">{user?.shop?.shop_name || 'My Garage'}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{user?.owner_name}</Typography>
              <Button fullWidth variant="outlined" color="error">Sign Out</Button>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Basic Information</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" fontWeight="bold" color="text.secondary" sx={{ mb: 1, display: 'block' }}>SHOP NAME</Typography>
                  <TextField fullWidth defaultValue={user?.shop?.shop_name || ''} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" fontWeight="bold" color="text.secondary" sx={{ mb: 1, display: 'block' }}>PHONE NUMBER</Typography>
                  <TextField fullWidth defaultValue={user?.shop?.phone_number || ''} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" fontWeight="bold" color="text.secondary" sx={{ mb: 1, display: 'block' }}>LOCATION / ADDRESS</Typography>
                  <TextField fullWidth multiline rows={2} defaultValue={user?.shop?.shop_location || ''} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" fontWeight="bold" color="text.secondary" sx={{ mb: 1, display: 'block' }}>OWNER NAME</Typography>
                  <TextField fullWidth defaultValue={user?.owner_name || ''} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" fontWeight="bold" color="text.secondary" sx={{ mb: 1, display: 'block' }}>CONTACT EMAIL</Typography>
                  <TextField fullWidth defaultValue={user?.mail || ''} disabled />
                </Grid>
              </Grid>
              
              <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button variant="outlined">Discard</Button>
                <Button variant="contained" startIcon={<Save size={18} />}>Save Changes</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

// Temporary internal IconButton definition since we forgot to import it at top
const IconButton = ({ children, sx, ...props }) => (
  <Button sx={{ minWidth: 'auto', p: 1, borderRadius: '50%', ...sx }} {...props}>
    {children}
  </Button>
);
