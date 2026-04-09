import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CircularProgress, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Tooltip } from '@mui/material';
import { Calendar, Eye } from 'lucide-react';
import api from '@/services/api';

export default function AdminBookings() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);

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

  return (
    <Box>
      <Box sx={{ mb: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, color: 'text.primary' }}>Master Bookings Log</Typography>
          <Typography variant="body2" color="text.secondary">Global view of all service appointments across the platform.</Typography>
        </Box>
      </Box>

      <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB', py: 2 }}>ID / DATE</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>CUSTOMER</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>SHOP / GARAGE</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>LIVE STATUS</TableCell>
                <TableCell align="right" sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #E5E7EB' }}>ACTIONS</TableCell>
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
                  <TableCell sx={{ border: 'none' }}>
                    <Typography variant="body2" fontWeight="bold" sx={{ color: '#3B82F6' }}>#{String(b.booking_id).padStart(4, '0')}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary', mt: 0.5 }}>
                      <Calendar size={12} />
                      <Typography variant="caption">{new Date(b.service_at).toLocaleString()}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ border: 'none' }}>
                    <Typography variant="body2" fontWeight="600" sx={{ color: 'text.primary' }}>{b.customer_name}</Typography>
                  </TableCell>
                  <TableCell sx={{ border: 'none' }}>
                    <Typography variant="body2" fontWeight="600" sx={{ color: 'text.primary' }}>{b.shop_name}</Typography>
                  </TableCell>
                  <TableCell sx={{ border: 'none' }}>
                    <Chip 
                      label={b.status.toUpperCase()} 
                      size="small" 
                      sx={{ 
                        bgcolor: b.status === 'completed' ? '#ECFDF5' : b.status === 'in_progress' ? '#FEF3C7' : b.status === 'cancelled' ? '#FEF2F2' : '#EFF6FF',
                        color: b.status === 'completed' ? '#10B981' : b.status === 'in_progress' ? '#D97706' : b.status === 'cancelled' ? '#EF4444' : '#3B82F6',
                        fontWeight: 600, fontSize: '0.7rem' 
                      }} 
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ border: 'none' }}>
                    <Tooltip title="View Transaction Data">
                      <IconButton size="small" sx={{ color: '#64748B', '&:hover': { color: '#3B82F6', bgcolor: '#EFF6FF' } }}>
                        <Eye size={18} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ border: 'none', py: 8, color: 'text.secondary' }}>
                    No bookings logged on the platform yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
      
    </Box>
  );
}
