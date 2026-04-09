import React, { useState, useEffect } from 'react';
import { Box, Typography, Tabs, Tab, Card, CardContent, Grid, Button, Chip, CircularProgress, Divider } from '@mui/material';
import { Calendar, MapPin, Wrench, ChevronRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function CustomerBookings() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const customerId = user?.customer_id || 1; 

  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    const fetchAllBookings = async () => {
      try {
        setLoading(true);
        // 1. Fetch all vehicles for the customer
        const vRes = await api.get(`/vehicle/list/${customerId}`);
        if (!vRes.data?.success) return;
        
        const vehicles = vRes.data.vehicles;
        let allBookings = [];
        
        // 2. Fetch bookings for each vehicle
        await Promise.all(vehicles.map(async (v) => {
          try {
            const bRes = await api.get(`/booking/vehicle/${v.vehicle_id}`);
            if (bRes.data?.success) {
               // Append vehicle details to bookings specifically for UI mapping
               const vBookings = bRes.data.bookings.map(b => ({
                 ...b,
                 vehicle_make: v.manufacturer,
                 vehicle_model: v.model_no
               }));
               allBookings = [...allBookings, ...vBookings];
            }
          } catch(e) { }
        }));
        
        // Sort descending
        allBookings.sort((a, b) => new Date(b.service_at) - new Date(a.service_at));
        setBookings(allBookings);
        
      } catch (e) {
        console.error("Failed to fetch bookings", e);
      } finally {
        setLoading(false);
      }
    };

    if (customerId) fetchAllBookings();
  }, [customerId]);

  const getFilteredBookings = () => {
    switch(tabValue) {
      case 1: return bookings.filter(b => b.status === 'pending' || b.status === 'pending_approval');
      case 2: return bookings.filter(b => b.status === 'assigned' || b.status === 'in_progress');
      case 3: return bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');
      default: return bookings;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending':
      case 'pending_approval': return { bg: '#FEF7E0', color: '#B45309', label: 'SCHEDULED' };
      case 'assigned':
      case 'in_progress': return { bg: '#E8F0FE', color: '#1D4ED8', label: 'IN PROGRESS' };
      case 'completed': return { bg: '#E6F4EA', color: '#15803D', label: 'COMPLETED' };
      case 'cancelled': return { bg: '#FCE8E6', color: '#B91C1C', label: 'CANCELLED' };
      default: return { bg: '#F1F5F9', color: '#475569', label: status?.toUpperCase() };
    }
  };

  const filteredBookings = getFilteredBookings();

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">My Bookings</Typography>
          <Typography variant="body2" color="text.secondary">Track your upcoming and past service appointments.</Typography>
        </Box>
        <Button variant="contained" onClick={() => navigate('/customer/home')}>
          Book New Service
        </Button>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs value={tabValue} onChange={(e, val) => setTabValue(val)} sx={{ '& .MuiTab-root': { fontWeight: 600 } }}>
          <Tab label={`All Bookings (${bookings.length})`} />
          <Tab label={`Scheduled (${bookings.filter(b => b.status.includes('pending')).length})`} />
          <Tab label={`In Progress (${bookings.filter(b => b.status === 'assigned' || b.status === 'in_progress').length})`} />
          <Tab label={`Past (${bookings.filter(b => b.status === 'completed' || b.status === 'cancelled').length})`} />
        </Tabs>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          {filteredBookings.length > 0 ? filteredBookings.map((b) => {
            const statusStyle = getStatusColor(b.status);
            const dateObj = new Date(b.service_at);
            return (
              <Grid item xs={12} key={b.booking_id}>
                <Card sx={{ 
                  borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none',
                  transition: 'all 0.2s', '&:hover': { borderColor: 'primary.main', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }
                }}>
                  <CardContent sx={{ p: { xs: 2, md: 3 }, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 3 }}>
                    
                    {/* Left Meta Group */}
                    <Box sx={{ display: 'flex', gap: 3 }}>
                      {/* Date Box */}
                      <Box sx={{ 
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
                        bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #E5E7EB', p: 1.5, minWidth: 80 
                      }}>
                        <Typography variant="caption" fontWeight="bold" color="text.secondary">{dateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</Typography>
                        <Typography variant="h5" fontWeight="bold" color="primary.main" sx={{ lineHeight: 1 }}>{dateObj.getDate()}</Typography>
                        <Typography variant="caption" color="text.secondary">{dateObj.getFullYear()}</Typography>
                      </Box>
                      
                      {/* Main Info */}
                      <Box>
                        <Chip 
                          label={statusStyle.label} 
                          size="small" 
                          sx={{ bgcolor: statusStyle.bg, color: statusStyle.color, fontWeight: 700, fontSize: '0.7rem', mb: 1, height: 20 }} 
                        />
                        <Typography variant="h6" fontWeight="bold">Detailed Service - {b.vehicle_make} {b.vehicle_model}</Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mt: 1, color: 'text.secondary' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Calendar size={14} />
                            <Typography variant="body2">{dateObj.toLocaleDateString()} at {dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <MapPin size={14} />
                            <Typography variant="body2">{b.shop_name}</Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>

                    {/* Right Action Group */}
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'center', md: 'flex-end' }, gap: 2, width: { xs: '100%', md: 'auto' } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="caption" fontWeight={600} color="text.secondary">ORDER ID</Typography>
                        <Typography variant="body2" fontWeight="bold">#{String(b.booking_id).padStart(4, '0')}</Typography>
                      </Box>
                      <Button 
                        variant={b.status === 'completed' ? 'outlined' : 'contained'} 
                        endIcon={<ChevronRight size={16} />}
                        onClick={() => navigate(`/customer/track/${b.booking_id}`)}
                        sx={{ ml: { xs: 'auto', md: 0 } }}
                      >
                        {b.status === 'completed' ? 'View Receipt' : 'Track Status'}
                      </Button>
                    </Box>

                  </CardContent>
                </Card>
              </Grid>
            );
          }) : (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8, bgcolor: '#F8FAFC', borderRadius: 3, border: '1px dashed #CBD5E1' }}>
                <Wrench size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>No bookings found limit.</Typography>
                <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate('/customer/home')}>Find a Garage</Button>
              </Box>
            </Grid>
          )}
        </Grid>
      )}
    </Box>
  );
}
