import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, CircularProgress, Chip, IconButton, Drawer, Avatar, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { AlertCircle, CheckCircle, Clock, X, ChevronRight, MessageSquare, IndianRupee } from 'lucide-react';
import api from '@/services/api';

export default function AdminDisputes() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  
  // Drawer/Approval state
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/bookings');
      if (res.data?.success) setBookings(res.data.bookings);
    } catch (e) {
      console.error("Failed to fetch global bookings", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleOpenReview = (booking) => {
    setSelectedBooking(booking);
    setDrawerOpen(true);
  };

  const handleAction = async (actionStr) => {
    if (!selectedBooking) return;
    try {
      setActionLoading(true);
      await api.post(`/admin/bookings/${selectedBooking.booking_id}/resolve?action=${actionStr}`);
      setDrawerOpen(false);
      fetchBookings(); // refresh list
    } catch (e) {
      alert(e.response?.data?.detail || "Action failed");
    } finally {
      setActionLoading(false);
    }
  };

  // The mockup is dark themed
  return (
    <Box>
      <Box sx={{ mb: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, color: 'text.primary' }}>Global Booking & Disputes</Typography>
          <Typography variant="body2" color="text.secondary">Manage enterprise-wide service operations and resolve flagged issues.</Typography>
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box sx={{ p: 1, bgcolor: '#FEF3C7', borderRadius: 2, display: 'flex' }}>
                   <AlertCircle size={20} color="#F59E0B" />
                </Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>Open Disputes</Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold">24 <Typography component="span" variant="body1" color="text.secondary" fontWeight="medium">cases</Typography></Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box sx={{ p: 1, bgcolor: '#EFF6FF', borderRadius: 2, display: 'flex' }}>
                   <CheckCircle size={20} color="#3B82F6" />
                </Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>Refunded Value</Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold">₹12,450</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bookings Table */}
      <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
        <TableContainer sx={{ boxShadow: 'none' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB', py: 2 }}>BOOKING ID</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>SHOP / CUSTOMER</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>STATUS</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>PAYMENT</TableCell>
                <TableCell align="right" sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>ACTION</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ border: 'none', py: 8 }}>
                    <CircularProgress sx={{ color: '#3B82F6' }} />
                  </TableCell>
                </TableRow>
              ) : bookings.length > 0 ? bookings.map((b) => (
                <TableRow key={b.booking_id} sx={{ '&:hover': { bgcolor: '#F8FAFC' }, transition: 'all 0.2s', borderBottom: '1px solid #E5E7EB' }}>
                  <TableCell sx={{ color: '#3B82F6', fontWeight: 600, border: 'none' }}>#{String(b.booking_id).padStart(4, '0')}</TableCell>
                  <TableCell sx={{ border: 'none' }}>
                    <Typography variant="body2" fontWeight="bold" sx={{ color: 'text.primary' }}>{b.shop_name}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>{b.customer_name}</Typography>
                  </TableCell>
                  <TableCell sx={{ border: 'none' }}>
                    <Chip 
                      label={b.status.toUpperCase()} 
                      size="small" 
                      sx={{ 
                        bgcolor: b.status === 'completed' ? '#ECFDF5' : b.status === 'cancelled' ? '#FEF2F2' : '#EFF6FF',
                        color: b.status === 'completed' ? '#10B981' : b.status === 'cancelled' ? '#EF4444' : '#3B82F6',
                        fontWeight: 600, fontSize: '0.7rem' 
                      }} 
                    />
                  </TableCell>
                  <TableCell sx={{ color: 'text.primary', fontWeight: 600, border: 'none' }}>₹{b.amount_charged || 0}</TableCell>
                  <TableCell align="right" sx={{ border: 'none' }}>
                    <Button 
                      variant="text" 
                      sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: '#EFF6FF' } }}
                      onClick={() => handleOpenReview(b)}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ border: 'none', py: 8, color: 'text.secondary' }}>
                    No bookings or disputes found over the platform.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Slide-out Review Drawer (Light Theme) */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 500, p: 0, bgcolor: '#FFFFFF', borderLeft: '1px solid #E5E7EB' } }}
      >
        {selectedBooking && (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E5E7EB' }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Typography variant="h6" fontWeight="bold">Booking #{String(selectedBooking.booking_id).padStart(4, '0')}</Typography>
                  <Chip label="DISPUTED" size="small" sx={{ bgcolor: '#FEF2F2', color: '#EF4444', fontWeight: 600, height: 20, fontSize: '0.7rem' }} />
                </Box>
                <Typography variant="body2" color="text.secondary">Service Date: {new Date(selectedBooking.service_at).toLocaleString()}</Typography>
              </Box>
              <IconButton onClick={() => setDrawerOpen(false)}><X size={20} color="#64748B"/></IconButton>
            </Box>

            <Box sx={{ flexGrow: 1, overflow: 'auto', p: 4 }}>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, p: 3, bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #E5E7EB' }}>
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold" display="block">SHOP</Typography>
                  <Typography variant="body2" fontWeight="bold" color="text.primary" sx={{ mt: 0.5 }}>{selectedBooking.shop_name}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold" display="block" align="right">CUSTOMER</Typography>
                  <Typography variant="body2" fontWeight="bold" color="text.primary" sx={{ mt: 0.5 }} align="right">{selectedBooking.customer_name}</Typography>
                </Box>
              </Box>

              {/* Simulated Customer Message */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={600} sx={{ mb: 2 }}>Customer Message</Typography>
                <Box sx={{ bgcolor: '#FEF2F2', p: 3, borderRadius: 2, borderLeft: '3px solid #EF4444' }}>
                  <Typography variant="body2" color="text.primary" sx={{ lineHeight: 1.6 }}>
                    "The service was completely not performed as stated. My brakes still squeak loudly and they refused to look at it when I returned it."
                  </Typography>
                </Box>
              </Box>

              {/* Simulated Shop Response */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={600} sx={{ mb: 2 }}>Shop Response</Typography>
                <Box sx={{ bgcolor: '#EFF6FF', p: 3, borderRadius: 2, borderLeft: '3px solid #3B82F6' }}>
                  <Typography variant="body2" color="text.primary" sx={{ lineHeight: 1.6 }}>
                    "Customer refused additional recommended brake pad replacements because they did not want to pay the extra fees. We only performed the basic service requested."
                  </Typography>
                </Box>
              </Box>

              {/* Evidence Images */}
              <Typography variant="subtitle2" color="text.secondary" fontWeight={600} sx={{ mb: 2 }}>Evidence Images</Typography>
              <Grid container spacing={2}>
                {[1, 2, 3].map((i) => (
                  <Grid item xs={4} key={i}>
                    <Box sx={{ 
                      height: 100, bgcolor: '#E2E8F0', borderRadius: 2,
                      backgroundImage: `url("https://images.unsplash.com/photo-1542323565-51924dcb6d5c?w=400&auto=format&fit=crop")`,
                      backgroundSize: 'cover', backgroundPosition: 'center'
                    }} />
                  </Grid>
                ))}
              </Grid>

            </Box>

            <Box sx={{ p: 4, bgcolor: '#F8FAFC', borderTop: '1px solid #E5E7EB', display: 'flex', gap: 2 }}>
              <Button 
                variant="outlined" fullWidth size="large" 
                sx={{ color: '#EF4444', borderColor: '#EF4444', '&:hover': { bgcolor: '#FEF2F2' }, fontWeight: 'bold' }}
                onClick={() => handleAction('reject_dispute')} disabled={actionLoading}
              >
                Reject Dispute
              </Button>
              <Button 
                variant="contained" fullWidth size="large"
                sx={{ bgcolor: '#3B82F6', '&:hover': { bgcolor: '#2563EB' }, fontWeight: 'bold' }}
                onClick={() => handleAction('refund')} disabled={actionLoading}
              >
                {actionLoading ? <CircularProgress size={24} color="inherit" /> : 'Approve Refund'}
              </Button>
            </Box>
          </Box>
        )}
      </Drawer>
      
    </Box>
  );
}
