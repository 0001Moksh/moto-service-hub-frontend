import React, { useState } from 'react';
import { Box, Typography, Stepper, Step, StepLabel, Alert, Paper } from '@mui/material';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '@/services/api';
import { Store, UploadCloud, CheckCircle } from 'lucide-react';

const steps = ['Email', 'Verify OTP', 'Password', 'Upload Aadhaar', 'Verify Details', 'Shop Details'];

export default function OwnerRegistration() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [aadhaarFile, setAadhaarFile] = useState(null);
  
  // Extracted Data State
  const [aadhaarData, setAadhaarData] = useState({
    name: '',
    gender: '',
    dob: '',
    aadhaar_number: '',
  });

  // Shop Data
  const [shopData, setShopData] = useState({
    shop_name: '',
    shop_location: '',
    phone_number: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => setError('');
  
  const handleStep1 = async (e) => {
    e.preventDefault();
    if (!email) return setError('Email is required');
    setLoading(true);
    handleNext();
    try {
      await api.post('/owner/signup/step1', { email });
      toast.success('OTP sent to email!');
      setActiveStep(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep2 = async (e) => {
    e.preventDefault();
    if (!otp) return setError('OTP is required');
    setLoading(true);
    handleNext();
    try {
      await api.post('/owner/signup/step2', { email, otp });
      toast.success('OTP verified!');
      setActiveStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep3 = async (e) => {
    e.preventDefault();
    if (password.length < 8) return setError('Password must be at least 8 characters');
    setLoading(true);
    handleNext();
    try {
      await api.post('/owner/signup/step3', { email, password });
      toast.success('Password secured!');
      setActiveStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep4 = async (e) => {
    e.preventDefault();
    if (!aadhaarFile) return setError('Please upload your Aadhaar card image');
    setLoading(true);
    handleNext();
    
    const formData = new FormData();
    formData.append('file', aadhaarFile);

    try {
      // Append query param email as backend expects query param or form data mix depending on implementation,
      // The backend expects email as query string for this file upload endpoint due to UploadFile spec
      const response = await api.post(`/owner/signup/step4-upload-aadhaar?email=${encodeURIComponent(email)}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Aadhaar processed automatically!');
      
      // Pre-fill next step with extracted data
      setAadhaarData({
        name: response.extracted_data.name || '',
        gender: response.extracted_data.gender || '',
        dob: response.extracted_data.dob || '',
        aadhaar_number: response.extracted_data.aadhaar_number || '',
      });
      setActiveStep(4);
    } catch (err) {
      setError(err.message || "Failed to process Aadhaar. Ensure image is clear.");
    } finally {
      setLoading(false);
    }
  };

  const handleStep5 = async (e) => {
    e.preventDefault();
    if (!aadhaarData.name || !aadhaarData.aadhaar_number) return setError('Please ensure details are filled');
    setLoading(true);
    handleNext();
    try {
      await api.post('/owner/signup/step5-verify-aadhaar', { 
        email, 
        owner_name: aadhaarData.name,
        gender: aadhaarData.gender,
        dob: aadhaarData.dob,
        aadhaar_number: aadhaarData.aadhaar_number
      });
      toast.success('Identity verified!');
      setActiveStep(5);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep6 = async (e) => {
    e.preventDefault();
    if (!shopData.shop_name || !shopData.shop_location || !shopData.phone_number) {
      return setError('Please fill all shop details');
    }
    setLoading(true);
    handleNext();
    try {
      await api.post('/owner/signup/step6-submit-request', { 
        email, 
        shop_name: shopData.shop_name,
        shop_location: shopData.shop_location,
        phone_number: shopData.phone_number
      });
      setIsSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <form onSubmit={handleStep1}>
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              helperText="We will send an OTP to verify."
            />
            <Button type="submit" fullWidth isLoading={loading} sx={{ mt: 2 }}>Send OTP</Button>
          </form>
        );
      case 1:
        return (
          <form onSubmit={handleStep2}>
             <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
              OTP sent to <strong>{email}</strong>
            </Typography>
            <Input
              label="6-Digit OTP"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              autoFocus
            />
            <Button type="submit" fullWidth isLoading={loading} sx={{ mt: 2 }}>Verify OTP</Button>
          </form>
        );
      case 2:
        return (
          <form onSubmit={handleStep3}>
            <Input
              label="Create Secure Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              helperText="Must be at least 8 characters long."
            />
            <Button type="submit" fullWidth isLoading={loading} sx={{ mt: 2 }}>Save Password</Button>
          </form>
        );
      case 3:
        return (
          <form onSubmit={handleStep4}>
            <Paper variant="outlined" sx={{ p: 4, textAlign: 'center', mb: 3, bgcolor: '#f8f9fa' }}>
              <UploadCloud size={48} color="#ccc" style={{ marginBottom: 16 }} />
              <Typography variant="body1" gutterBottom>Upload Aadhaar Card</Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                Our AI will automatically extract your details securely.
              </Typography>
              <input
                accept="image/*"
                type="file"
                id="aadhaar-upload"
                onChange={(e) => setAadhaarFile(e.target.files[0])}
                style={{ display: 'none' }}
              />
              <label htmlFor="aadhaar-upload">
                <Button variant="outlined" component="span">
                  {aadhaarFile ? aadhaarFile.name : 'Select Image File'}
                </Button>
              </label>
            </Paper>
            <Button type="submit" fullWidth isLoading={loading} disabled={!aadhaarFile}>Process Document</Button>
          </form>
        );
      case 4:
        return (
           <form onSubmit={handleStep5}>
            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
              Review the details extracted by our AI. You can edit them if incorrect.
            </Typography>
            <Input
              label="Full Name as per Aadhaar"
              value={aadhaarData.name}
              onChange={(e) => setAadhaarData({...aadhaarData, name: e.target.value})}
              required
            />
            <Input
              label="Aadhaar Number"
              value={aadhaarData.aadhaar_number}
              onChange={(e) => setAadhaarData({...aadhaarData, aadhaar_number: e.target.value})}
              required
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Input
                label="Gender"
                value={aadhaarData.gender}
                onChange={(e) => setAadhaarData({...aadhaarData, gender: e.target.value})}
              />
              <Input
                label="Date of Birth"
                value={aadhaarData.dob}
                onChange={(e) => setAadhaarData({...aadhaarData, dob: e.target.value})}
                helperText="Format: YYYY-MM-DD"
              />
            </Box>
            <Button type="submit" fullWidth isLoading={loading} sx={{ mt: 2 }}>Confirm Identity</Button>
          </form>
        );
      case 5:
        return (
          <form onSubmit={handleStep6}>
            <Input
              label="Garage / Shop Name"
              value={shopData.shop_name}
              onChange={(e) => setShopData({...shopData, shop_name: e.target.value})}
              required
            />
            <Input
              label="Full Location Address"
              value={shopData.shop_location}
              onChange={(e) => setShopData({...shopData, shop_location: e.target.value})}
              required
              multiline
              rows={2}
            />
             <Input
              label="Business Phone Number"
              value={shopData.phone_number}
              onChange={(e) => setShopData({...shopData, phone_number: e.target.value})}
              required
            />
            <Button type="submit" fullWidth isLoading={loading} sx={{ mt: 2 }} variant="contained" color="secondary">
              Submit Application
            </Button>
          </form>
        );
      default:
        return null;
    }
  };

  if (isSuccess) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 2 }}>
        <Card sx={{ maxWidth: 500, width: '100%', p: 4, textAlign: 'center' }}>
          <CheckCircle size={64} color="#34A853" style={{ marginBottom: 16 }} />
          <Typography variant="h4" gutterBottom fontWeight="bold">Application Submitted!</Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            Thank you for registering your garage with Moto Service Hub. Your profile is currently under review by our administrators.
          </Typography>
          <Typography variant="body2" color="primary" sx={{ mb: 4 }}>
            You will receive an email confirmation once approved.
          </Typography>
          <Button variant="outlined" fullWidth onClick={() => navigate('/')}>Return to Home</Button>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 2 }}>
      <Card sx={{ maxWidth: 600, width: '100%', p: 3 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
          <Store color="#4285F4" size={28} />
          <Typography variant="h5" fontWeight="bold">Garage Partner Setup</Typography>
        </Box>

        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4, display: { xs: 'none', sm: 'flex' } }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Typography variant="body2" sx={{ display: { xs: 'block', sm: 'none' }, mb: 2, fontWeight: 'bold' }}>
          Step {activeStep + 1} of {steps.length}: {steps[activeStep]}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box sx={{ minHeight: 250 }}>
          {renderStepContent()}
        </Box>
        
        {activeStep > 0 && activeStep < steps.length && !loading && (
           <Button variant="text" onClick={() => setActiveStep(prev => prev - 1)} sx={{ mt: 2 }}>Back</Button>
        )}
      </Card>
    </Box>
  );
}
