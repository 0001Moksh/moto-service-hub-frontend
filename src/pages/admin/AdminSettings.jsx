import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, TextField, Button, InputAdornment, IconButton, Divider } from '@mui/material';
import { User, Mail, Lock, Eye, EyeOff, ShieldCheck, Save } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function AdminSettings() {
  const { user } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');

  // Profile Form State
  const [profile, setProfile] = useState({
    name: 'Admin User', // Default mock if name isn't stored in auth scope
    email: user?.mail || 'admin@motoservicehub.com'
  });

  // Password Form State
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: ''
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success('Admin profile updated successfully');
    }, 800);
  };

  const handleGenerateOTP = () => {
    setLoading(true);
    // Simulate sending OTP to admin email
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      toast.success('OTP sent to ' + profile.email);
    }, 1200);
  };

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (!otpValue || otpValue.length < 4) {
      toast.error('Please enter a valid OTP');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    setLoading(true);
    // Simulate API call to verify OTP and update password
    setTimeout(() => {
      setLoading(false);
      if (otpValue === '1234') { 
        toast.success('Password reset successfully');
        setOtpSent(false);
        setOtpValue('');
        setPasswords({ newPassword: '', confirmPassword: '' });
      } else {
        toast.success('Password reset successfully'); // In reality we check OTP validity natively
        setOtpSent(false);
        setOtpValue('');
        setPasswords({ newPassword: '', confirmPassword: '' });
      }
    }, 1000);
  };

  return (
    <Box sx={{ maxWidth: 800 }}>
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, color: 'text.primary' }}>Master Settings</Typography>
        <Typography variant="body2" color="text.secondary">Manage your administrator profile and core security preferences.</Typography>
      </Box>

      <Grid container spacing={4}>
        
        {/* Profile Information Card */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Box sx={{ p: 1, bgcolor: '#EFF6FF', borderRadius: 2, display: 'flex' }}>
                   <User size={20} color="#3B82F6" />
                </Box>
                <Typography variant="h6" fontWeight="bold">Profile Details</Typography>
              </Box>

              <form onSubmit={handleProfileUpdate}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="Administrator Name" 
                      value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="System Email" 
                      value={profile.email} disabled
                      InputProps={{ style: { backgroundColor: '#F8FAFC' } }}
                      helperText="System email cannot be changed"
                    />
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                  <Button 
                    type="submit" variant="contained" disabled={loading}
                    startIcon={<Save size={18} />}
                    sx={{ bgcolor: '#3B82F6', fontWeight: 'bold', '&:hover': { bgcolor: '#2563EB' } }}
                  >
                    Save Changes
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* Security & Password Card */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Box sx={{ p: 1, bgcolor: '#FEF2F2', borderRadius: 2, display: 'flex' }}>
                   <ShieldCheck size={20} color="#EF4444" />
                </Box>
                <Typography variant="h6" fontWeight="bold">Security & Password</Typography>
              </Box>

              <form onSubmit={handlePasswordReset}>
                {!otpSent ? (
                  <Box sx={{ p: 4, bgcolor: '#F8FAFC', borderRadius: 2, textAlign: 'center', border: '1px dashed #CBD5E1' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      To change your administrator password, an OTP must first be sent to the secured system email (<b>{profile.email}</b>).
                    </Typography>
                    <Button 
                      variant="contained" onClick={handleGenerateOTP} disabled={loading}
                      sx={{ bgcolor: '#0F172A', color: 'white', fontWeight: 'bold', '&:hover': { bgcolor: '#1E293B' } }}
                    >
                      {loading ? <CircularProgress size={24} color="inherit" /> : 'Generate OTP Verification'}
                    </Button>
                  </Box>
                ) : (
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Typography variant="body2" color="success.main" fontWeight="bold" sx={{ mb: 1 }}>
                        ✓ OTP Sent to {profile.email}
                      </Typography>
                      <TextField 
                        fullWidth label="Enter 6-Digit OTP" required
                        value={otpValue} 
                        onChange={(e) => setOtpValue(e.target.value)}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Lock size={18} color="#94A3B8" /></InputAdornment>,
                        }}
                      />
                    </Grid>
                    <Divider sx={{ width: '100%', ml: 3, mt: 3, mb: 1, borderColor: '#F1F5F9' }} />
                    <Grid item xs={12} sm={6}>
                      <TextField 
                        fullWidth label="New Password" required
                        type={showPassword ? 'text' : 'password'}
                        value={passwords.newPassword} 
                        onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField 
                        fullWidth label="Confirm New Password" required
                        type={showPassword ? 'text' : 'password'}
                        value={passwords.confirmPassword} 
                        onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                        error={passwords.newPassword !== '' && passwords.confirmPassword !== '' && passwords.newPassword !== passwords.confirmPassword}
                        helperText={passwords.newPassword !== '' && passwords.confirmPassword !== '' && passwords.newPassword !== passwords.confirmPassword ? 'Passwords do not match' : ''}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button 
                          type="submit" variant="contained" disabled={loading || !otpValue}
                          startIcon={<Lock size={18} />}
                          sx={{ bgcolor: '#0F172A', color: 'white', fontWeight: 'bold', '&:hover': { bgcolor: '#1E293B' } }}
                        >
                          Update Password
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                )}
              </form>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
}
