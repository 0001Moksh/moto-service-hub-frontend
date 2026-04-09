import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Alert } from '@mui/material';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '@/services/api';
import { sanitizeInput } from '@/utils/security';
import { LogIn } from 'lucide-react';

export default function UnifiedLogin() {
  const [roleIndex, setRoleIndex] = useState(0); // 0: Customer, 1: Owner, 2: Admin
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleRoleChange = (event, newValue) => {
    setRoleIndex(newValue);
    setErrorMessage('');
  };

  const getRoleParams = () => {
    switch(roleIndex) {
      case 0: return { type: 'customer', endpoint: '/customer/signin', redirect: '/customer/dashboard' };
      case 1: return { type: 'owner', endpoint: '/owner/signin', redirect: '/owner/dashboard' }; // will redirect to shop dashboard later based on logic
      case 2: return { type: 'admin', endpoint: '/admin/login', redirect: '/admin/dashboard' };
      default: return { type: 'customer', endpoint: '/customer/signin', redirect: '/customer/dashboard' };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    // Validate inputs
    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    const cleanEmail = sanitizeInput(email);
    const cleanPassword = sanitizeInput(password); // Dompurify strips HTML, passwords logically shouldn't contain HTML tags meant as executable scripts

    setLoading(true);
    const params = getRoleParams();

    try {
      // Axios call with withCredentials: true natively handles the HttpOnly cookie in the background
      const response = await api.post(params.endpoint, {
        email: cleanEmail,
        password: cleanPassword
      });

      if (response.success) {
        toast.success(`Welcome back!`);
        
        // Extract inner user object based on role return format
        let userData = {};
        if (params.type === 'admin') userData = response.admin;
        if (params.type === 'owner') userData = response.owner;
        if (params.type === 'customer') userData = response.customer;

        // Condition the store caching
        login(userData, params.type);
        
        // Custom Owner routing to active shop later, simple unified dashboard redirection for now
        navigate(params.redirect);
      } else {
        setErrorMessage(response.message || 'Login failed.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'An error occurred during signin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'background.default',
      p: 2
    }}>
      <Card sx={{ maxWidth: 450, width: '100%', p: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Box sx={{
            bgcolor: 'primary.main',
            color: 'white',
            p: 1.5,
            borderRadius: '50%',
            mb: 2
          }}>
            <LogIn size={32} />
          </Box>
          <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="bold">
            Moto Service Hub
          </Typography>
          <Typography variant="body1" color="textSecondary" align="center">
            Sign in to your account
          </Typography>
        </Box>

        <Tabs 
          value={roleIndex} 
          onChange={handleRoleChange} 
          variant="fullWidth" 
          sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Customer" />
          <Tab label="Shop Owner" />
          <Tab label="Admin" />
        </Tabs>

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {errorMessage}
          </Alert>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{ mb: 4 }}
          />

          <Button
            type="submit"
            fullWidth
            size="large"
            isLoading={loading}
          >
            Sign In
          </Button>
        </form>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="textSecondary">
            {roleIndex === 0 && "Don't have a customer account? "}
            {roleIndex === 1 && "Want to partner with us? "}
            {roleIndex === 2 && "Restricted admin access."}
          </Typography>
        </Box>
      </Card>
    </Box>
  );
}
