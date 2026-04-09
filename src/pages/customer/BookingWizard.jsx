import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, TextField, Grid, Card, CardContent, CircularProgress, Stepper, Step, StepLabel, IconButton, Chip } from '@mui/material';
import { Car, Wrench, Calendar as CalendarIcon, CheckCircle, ArrowLeft, ArrowRight, Clock, Plus } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function BookingWizard() {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const customerId = user?.customer_id || 1; 

  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  
  // Data State
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  
  const [issues, setIssues] = useState(['']);
  
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState(null);

  const steps = ['Select Vehicle', 'Service Details', 'Schedule', 'Confirm'];

  useEffect(() => {
    // Fetch customer vehicles on mount
    const fetchVehicles = async () => {
      try {
        const res = await api.get(`/vehicle/list/${customerId}`);
        if (res.data?.success) setVehicles(res.data.vehicles);
      } catch (e) {
        console.error("Failed to fetch vehicles", e);
      }
    };
    if (customerId) fetchVehicles();
  }, [customerId]);

  useEffect(() => {
    // Fetch slots when date or shop changes and we are on step 2
    if (activeStep === 2 && shopId && selectedDate) {
      const fetchSlots = async () => {
        try {
          setLoading(true);
          const res = await api.get(`/booking/available-slots/${shopId}/${selectedDate}`);
          if (res.data?.success) setAvailableSlots(res.data.slots);
        } catch (e) {
          console.error("Failed to fetch slots", e);
          setAvailableSlots([]);
        } finally {
          setLoading(false);
        }
      };
      fetchSlots();
    }
  }, [activeStep, shopId, selectedDate]);

  const handleNext = async () => {
    try {
      setLoading(true);
      
      // Step 0 -> 1: Create Session with Vehicle
      if (activeStep === 0) {
        if (!selectedVehicleId) return alert("Please select a vehicle");
        
        let currentSessionId = sessionId;
        if (!currentSessionId) {
          const res = await api.post('/booking/session/create', {
            vehicle_id: selectedVehicleId,
            customer_id: customerId
          });
          currentSessionId = res.data.session_id;
          setSessionId(currentSessionId);
        }
        setActiveStep(1);
      }
      
      // Step 1 -> 2: Add Issues & Select Shop
      else if (activeStep === 1) {
        const validIssues = issues.filter(i => i.trim().length >= 5);
        if (validIssues.length === 0) return alert("Please add at least one issue (min 5 characters)");
        
        // Add issues
        await api.post('/booking/step2-add-issue', {
          session_id: sessionId,
          vehicle_id: selectedVehicleId,
          issue_from_customer: validIssues
        });
        
        // Immediately select shop
        await api.post('/booking/step3-select-shop', {
          session_id: sessionId,
          vehicle_id: selectedVehicleId,
          shop_id: parseInt(shopId)
        });
        
        setActiveStep(2);
      }
      
      // Step 2 -> 3: Check Slot
      else if (activeStep === 2) {
        if (!selectedTimeSlot) return alert("Please select a time slot");
        setActiveStep(3);
      }
      
      // Step 3: Confirm Booking
      else if (activeStep === 3) {
        const res = await api.post('/booking/step4-book-timeslot', {
          session_id: sessionId,
          vehicle_id: selectedVehicleId,
          shop_id: parseInt(shopId),
          date: selectedDate,
          time_slot: selectedTimeSlot
        });
        
        if (res.data?.success) {
          setConfirmedBookingId(res.data.booking.booking_id);
          setBookingConfirmed(true);
        }
      }
    } catch (e) {
      alert(e.response?.data?.detail || "An error occurred during booking");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleIssueChange = (index, value) => {
    const newIssues = [...issues];
    newIssues[index] = value;
    setIssues(newIssues);
  };

  const addIssueField = () => setIssues([...issues, '']);
  const removeIssueField = (index) => setIssues(issues.filter((_, i) => i !== index));

  // Future Dates Generator
  const getNext7Days = () => {
    const dates = [];
    for(let i=0; i<7; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        dates.push(d.toISOString().split('T')[0]);
    }
    return dates;
  };

  if (bookingConfirmed) {
    return (
      <Box sx={{ maxWidth: 600, mx: 'auto', mt: 8, textAlign: 'center' }}>
        <CheckCircle size={64} color="#34A853" style={{ marginBottom: 24 }} />
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>Booking Confirmed!</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your service appointment has been scheduled for {selectedDate} at {selectedTimeSlot}.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => navigate('/customer/bookings')}>View My Bookings</Button>
          <Button variant="contained" onClick={() => navigate(`/customer/track/${confirmedBookingId}`)}>Track Service</Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Book an Appointment</Typography>
      
      <Stepper activeStep={activeStep} sx={{ mb: 6 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          
          {/* STEP 0: Select Vehicle */}
          {activeStep === 0 && (
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Which vehicle needs service?</Typography>
              <Grid container spacing={3}>
                {vehicles.map(v => (
                  <Grid item xs={12} sm={6} key={v.vehicle_id}>
                    <Card 
                      onClick={() => setSelectedVehicleId(v.vehicle_id)}
                      sx={{ 
                        borderRadius: 2, 
                        border: selectedVehicleId === v.vehicle_id ? '2px solid #4285F4' : '1px solid #E5E7EB',
                        bgcolor: selectedVehicleId === v.vehicle_id ? '#F8FAFC' : 'white',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2 }}>
                        <Box sx={{ p: 1.5, bgcolor: '#E8F0FE', borderRadius: 2 }}><Car color="#4285F4" /></Box>
                        <Box>
                          <Typography fontWeight="bold">{v.manufacturer} {v.model_no}</Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'uppercase' }}>{v.reg_number}</Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
                
                <Grid item xs={12} sm={6}>
                  <Card 
                    onClick={() => navigate('/customer/vehicles')}
                    sx={{ 
                      borderRadius: 2, border: '1px dashed #94A3B8', height: '100%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', bgcolor: '#F8FAFC', '&:hover': { bgcolor: '#F1F5F9' }
                    }}
                  >
                    <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
                      <Plus color="#64748B" size={24} style={{ marginBottom: 8 }} />
                      <Typography variant="body2" fontWeight={500} color="text.secondary">Add New Vehicle</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* STEP 1: Add Issues */}
          {activeStep === 1 && (
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Describe the issues</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Help the mechanic understand what needs to be fixed.
              </Typography>
              
              {issues.map((issue, idx) => (
                <Box key={idx} sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField 
                    fullWidth 
                    label={`Issue ${idx + 1}`} 
                    value={issue} 
                    onChange={(e) => handleIssueChange(idx, e.target.value)}
                    placeholder="e.g., Brake making a squeaking noise..."
                  />
                  {issues.length > 1 && (
                    <Button color="error" onClick={() => removeIssueField(idx)}>Remove</Button>
                  )}
                </Box>
              ))}
              
              <Button startIcon={<Plus size={16} />} onClick={addIssueField} sx={{ mt: 1 }}>
                Add Another Issue
              </Button>
            </Box>
          )}

          {/* STEP 2: Select Date & Time */}
          {activeStep === 2 && (
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Select Date & Time</Typography>
              
              {/* Dates */}
              <Box sx={{ display: 'flex', overflowX: 'auto', gap: 2, pb: 2, mb: 4, '&::-webkit-scrollbar': { height: 6 } }}>
                {getNext7Days().map(dateStr => {
                  const dObj = new Date(dateStr);
                  const displayDay = dObj.toLocaleDateString('en-US', { weekday: 'short' });
                  const displayDate = dObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
                  const isSelected = selectedDate === dateStr;
                  
                  return (
                    <Box 
                      key={dateStr}
                      onClick={() => { setSelectedDate(dateStr); setSelectedTimeSlot(null); }}
                      sx={{ 
                        minWidth: 80, p: 1.5, borderRadius: 2, cursor: 'pointer', textAlign: 'center', flexShrink: 0,
                        border: isSelected ? '2px solid #4285F4' : '1px solid #E5E7EB',
                        bgcolor: isSelected ? '#E8F0FE' : 'white'
                      }}
                    >
                      <Typography variant="caption" display="block" color={isSelected ? 'primary.main' : 'text.secondary'} fontWeight={600}>{displayDay}</Typography>
                      <Typography variant="body1" fontWeight="bold" color={isSelected ? 'primary.main' : 'text.primary'}>{displayDate.split(' ')[0]}</Typography>
                      <Typography variant="caption" color={isSelected ? 'primary.main' : 'text.secondary'}>{displayDate.split(' ')[1]}</Typography>
                    </Box>
                  );
                })}
              </Box>
              
              {/* Time Slots */}
              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2 }}>Available Time Slots</Typography>
              {loading ? <CircularProgress size={24} /> : (
                <Grid container spacing={2}>
                  {availableSlots.length > 0 ? availableSlots.map((slot, idx) => (
                    <Grid item xs={6} sm={4} md={3} key={idx}>
                      <Chip 
                        label={slot.time_slot}
                        onClick={() => setSelectedTimeSlot(slot.time_slot)}
                        color={selectedTimeSlot === slot.time_slot ? "primary" : "default"}
                        variant={selectedTimeSlot === slot.time_slot ? "filled" : "outlined"}
                        sx={{ width: '100%', py: 2.5, borderRadius: 2, fontWeight: selectedTimeSlot === slot.time_slot ? 600 : 500 }}
                        disabled={!slot.is_available}
                      />
                    </Grid>
                  )) : (
                    <Grid item xs={12}>
                      <Typography color="text.secondary">No slots available for this date. Please select another day.</Typography>
                    </Grid>
                  )}
                </Grid>
              )}
            </Box>
          )}

          {/* STEP 3: Confirm Details */}
          {activeStep === 3 && (
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Review Booking Details</Typography>
              
              <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 2, mb: 3 }}>
                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                      <CalendarIcon size={18} color="#64748B" />
                      <Typography variant="body2" color="text.secondary">Date & Time</Typography>
                    </Box>
                    <Typography fontWeight="bold">{selectedDate} | {selectedTimeSlot}</Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                      <Car size={18} color="#64748B" />
                      <Typography variant="body2" color="text.secondary">Vehicle</Typography>
                    </Box>
                    <Typography fontWeight="bold">
                      {vehicles.find(v => v.vehicle_id === selectedVehicleId)?.reg_number || 'Vehicle Selected'}
                    </Typography>
                  </Grid>
                </Grid>
                
                <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid #E5E7EB' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Reported Issues:</Typography>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    {issues.filter(i => i.trim() !== '').map((iss, i) => (
                      <li key={i}><Typography variant="body2" fontWeight={500}>{iss}</Typography></li>
                    ))}
                  </ul>
                </Box>
              </Box>
            </Box>
          )}

        </CardContent>
        
        {/* Navigation Actions */}
        <Box sx={{ px: { xs: 3, md: 5 }, py: 3, bgcolor: '#F9FAFB', borderTop: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between' }}>
          <Button 
            disabled={activeStep === 0 || loading} 
            onClick={handleBack} 
            startIcon={<ArrowLeft size={18} />}
          >
            Back
          </Button>
          <Button 
            variant="contained" 
            onClick={handleNext} 
            disabled={loading}
            endIcon={activeStep !== steps.length - 1 ? <ArrowRight size={18} /> : <CheckCircle size={18} />}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : activeStep === steps.length - 1 ? 'Confirm Booking' : 'Next Step'}
          </Button>
        </Box>
      </Card>
      
    </Box>
  );
}
