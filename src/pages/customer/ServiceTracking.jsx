import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, CircularProgress, Stepper, Step, StepLabel, StepConnector, Avatar, Divider, Chip } from '@mui/material';
import { MapPin, Phone, Car, Wrench, CheckCircle, ChevronLeft } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/services/api';

export default function ServiceTracking() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/booking/confirmation/${bookingId}`);
        if(res.data?.success) setBooking(res.data);
      } catch (e) {
        console.error("Failed to fetch booking tracking", e);
      } finally {
        setLoading(false);
      }
    };
    if (bookingId) fetchBookingDetails();
  }, [bookingId]);

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}><CircularProgress /></Box>;
  }

  if (!booking) {
    return (
      <Box sx={{ textAlign: 'center', p: 8 }}>
        <Typography variant="h6" color="error">Booking not found.</Typography>
        <Button onClick={() => navigate('/customer/bookings')} sx={{ mt: 2 }}>Back to Bookings</Button>
      </Box>
    );
  }

  // Determine Stepper status
  // Our states: pending/pending_approval -> assigned -> in_progress -> completed
  const trackingSteps = [
    { label: 'Booking Confirmed', description: 'Your service request is confirmed.', time: new Date(booking.service_at).toLocaleString() },
    { label: 'Vehicle Picked Up', description: 'Driver is arriving to fetch your vehicle.', time: 'Expected shortly' },
    { label: 'Service In Progress', description: 'Mechanic is diagnosing and repairing.', time: 'Ongoing' },
    { label: 'Service Completed', description: 'Vehicle is ready for delivery.', time: 'Pending' }
  ];

  let activeStep = 0;
  if(booking.status === 'assigned') activeStep = 1;
  else if(booking.status === 'in_progress') activeStep = 2;
  else if(booking.status === 'completed') activeStep = 4; // all done

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
      <Button 
        startIcon={<ChevronLeft size={18} />} 
        onClick={() => navigate('/customer/bookings')}
        sx={{ mb: 4, color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: 'transparent' } }}
      >
        Back to Orders
      </Button>

      <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>Order #{String(booking.booking_id).padStart(4, '0')}</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Track your vehicle's service progress in real-time.
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={7} lg={8}>
          <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', mb: 4 }}>
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 4 }}>Tracking Progress</Typography>
              
              <Stepper activeStep={activeStep} orientation="vertical">
                {trackingSteps.map((step, index) => (
                  <Step key={index} expanded={true}>
                    <StepLabel 
                      StepIconComponent={(props) => (
                        <Box sx={{ 
                          width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          bgcolor: props.completed || props.active ? 'primary.main' : '#E2E8F0',
                          color: props.completed || props.active ? 'white' : '#64748B',
                          boxShadow: props.active ? '0 0 0 4px #E8F0FE' : 'none'
                        }}>
                          {props.completed ? <CheckCircle size={16} /> : index + 1}
                        </Box>
                      )}
                    >
                      <Typography variant="subtitle1" fontWeight={activeStep === index ? "bold" : 500} color={activeStep >= index ? 'text.primary' : 'text.secondary'}>
                        {step.label}
                      </Typography>
                    </StepLabel>
                    <Box sx={{ ml: 4, pl: 2, pb: index === trackingSteps.length - 1 ? 0 : 4, borderLeft: index === trackingSteps.length - 1 ? 'none' : '1px solid #E2E8F0', mt: -1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                          <Typography variant="body2" color="text.secondary">{step.description}</Typography>
                          {(activeStep >= index) && (
                            <Chip label={step.time} size="small" sx={{ height: 20, fontSize: '0.65rem' }} />
                          )}
                        </Box>

                        {/* Active Step Context Card */}
                        {activeStep === index && index === 2 && (
                          <Box sx={{ mt: 3, p: 2, bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #E5E7EB', display: 'flex', gap: 2 }}>
                            <Avatar sx={{ bgcolor: 'secondary.main', width: 40, height: 40 }}>
                              <Wrench size={20} />
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2" fontWeight="bold">Assigned Mechanic Working</Typography>
                              <Typography variant="body2" color="text.secondary">Diagnostic checks running via Garage systems.</Typography>
                              <Button size="small" variant="outlined" sx={{ mt: 1 }}>Call Workshop</Button>
                            </Box>
                          </Box>
                        )}
                    </Box>
                  </Step>
                ))}
              </Stepper>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5} lg={4}>
          <Box sx={{ position: 'sticky', top: 90, display: 'flex', flexDirection: 'column', gap: 3 }}>
            
            {/* Garage Details */}
            <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="subtitle2" fontWeight="bold" color="text.secondary" sx={{ mb: 2 }}>SERVICE CENTER</Typography>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>{booking.shop_name}</Typography>
                
                <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5, mt: 2 }}>
                  <MapPin size={18} color="#64748B" style={{ flexShrink: 0, marginTop: 2 }} />
                  <Typography variant="body2" color="text.secondary">Location coordinates received. Verified MSH partner.</Typography>
                </Box>
                
                <Divider sx={{ my: 3 }} />
                <Button fullWidth variant="outlined" startIcon={<Phone size={16} />}>Contact Garage</Button>
              </CardContent>
            </Card>

            {/* Vehicle Details */}
            <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="subtitle2" fontWeight="bold" color="text.secondary" sx={{ mb: 2 }}>VEHICLE</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #E5E7EB' }}>
                  <Box sx={{ p: 1, bgcolor: 'white', borderRadius: 1.5, border: '1px solid #E5E7EB' }}>
                    <Car size={24} color="#64748B" />
                  </Box>
                  <Box>
                    <Typography fontWeight="bold" sx={{ textTransform: 'uppercase' }}>{booking.vehicle_reg_number}</Typography>
                    <Typography variant="body2" color="text.secondary">Moto Service Hub Assured</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>

          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
