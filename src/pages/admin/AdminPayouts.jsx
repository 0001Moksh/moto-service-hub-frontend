import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, CircularProgress, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, InputAdornment, Chip } from '@mui/material';
import { IndianRupee, FileText, CheckCircle, Percent, Download, Store } from 'lucide-react';
import api from '@/services/api';

export default function AdminPayouts() {
  const [loading, setLoading] = useState(true);
  const [payoutsData, setPayoutsData] = useState(null);
  const [commissionRate, setCommissionRate] = useState(10);

  const fetchPayouts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/payouts');
      if (res.data?.success) setPayoutsData(res.data);
    } catch (e) {
      console.error("Failed to fetch payouts", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayouts();
  }, []);

  const handleApprovePayout = async (shopId) => {
    // Simulated payout endpoint
    if (!window.confirm("Approve and transfer funds to this shop?")) return;
    try {
      alert(`Payout successfully queued for Shop ID: ${shopId}`);
      // In a real app we would call a POST endpoint here and refresh data
    } catch(e) {
      alert("Payout failed");
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="text.primary">Payouts & Commission Control</Typography>
          <Typography variant="body2" color="text.secondary">Manage platform revenue returns and distribute earnings to partner shops.</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={16} />} sx={{ borderColor: '#E5E7EB', color: 'text.primary', '&:hover': { bgcolor: '#F8FAFC' } }}>
          Export Report
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {/* Commission Control */}
        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Box sx={{ p: 1, bgcolor: '#FEF3C7', borderRadius: 2, display: 'flex' }}>
                  <Percent size={20} color="#F59E0B" />
                </Box>
                <Typography variant="subtitle2" fontWeight={600} color="text.primary">Global Commission Rate</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Current rate deducted from booking gross before payouts.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField 
                  size="small" 
                  value={commissionRate}
                  onChange={(e) => setCommissionRate(e.target.value)}
                  InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
                  sx={{ width: 100, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <Button variant="contained" sx={{ bgcolor: '#3B82F6', fontWeight: 'bold', '&:hover': { bgcolor: '#2563EB' }, borderRadius: 2 }}>Save</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Revenue Summaries */}
        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ p: 1, bgcolor: '#ECFDF5', display: 'inline-flex', borderRadius: 2, mb: 2 }}>
                <IndianRupee size={20} color="#10B981" />
              </Box>
              <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1 }}>Total Platform Revenue</Typography>
              <Typography variant="h3" fontWeight="bold" color="text.primary">
                ₹{(payoutsData?.platform_total_gross || 0).toLocaleString()}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>Based on all completed bookings globally</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
            <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              <Box>
                <Box sx={{ p: 1, bgcolor: '#EFF6FF', display: 'inline-flex', borderRadius: 2, mb: 2 }}>
                  <FileText size={20} color="#3B82F6" />
                </Box>
                <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1 }}>Pending Payouts</Typography>
                <Typography variant="h3" fontWeight="bold" color="primary.main">
                  ₹{((payoutsData?.platform_total_gross || 0) - (payoutsData?.platform_commission || 0)).toLocaleString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Pending Shop Payouts */}
      <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
        <Box sx={{ p: 3, borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight="bold" color="text.primary">Pending Shop Payouts</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" size="small" sx={{ borderColor: '#E5E7EB', color: 'text.primary', fontWeight: 'bold' }}>Filter</Button>
            <Button variant="contained" size="small" sx={{ bgcolor: '#3B82F6', fontWeight: 'bold', '&:hover': { bgcolor: '#2563EB' } }}>Bulk Approve</Button>
          </Box>
        </Box>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid #E5E7EB' }}>SHOP NAME</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid #E5E7EB' }}>JOBS COMPLETED</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid #E5E7EB' }}>GROSS REVENUE</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid #E5E7EB' }}>NET PAYOUT (-{commissionRate}%)</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid #E5E7EB' }}>ACTION</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6, border: 'none' }}><CircularProgress sx={{ color: '#3B82F6' }} /></TableCell>
                </TableRow>
              ) : payoutsData?.payouts?.length > 0 ? payoutsData.payouts.map((shop, idx) => (
                <TableRow key={shop.shop_id} sx={{ transition: 'all 0.2s', '&:hover': { bgcolor: '#F8FAFC' } }}>
                  <TableCell sx={{ borderBottom: idx === payoutsData.payouts.length - 1 ? 'none' : '1px solid #E5E7EB' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <Store size={20} color="#3B82F6" />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold" color="text.primary">{shop.shop_name}</Typography>
                        <Typography variant="caption" color="text.secondary">{shop.location}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell align="center" sx={{ borderBottom: idx === payoutsData.payouts.length - 1 ? 'none' : '1px solid #E5E7EB' }}>
                     <Chip label={`${shop.jobs} jobs`} size="small" sx={{ fontWeight: 600, bgcolor: '#F1F5F9', color: 'text.secondary' }} />
                  </TableCell>
                  <TableCell align="right" sx={{ borderBottom: idx === payoutsData.payouts.length - 1 ? 'none' : '1px solid #E5E7EB' }}><Typography fontWeight={600} color="text.primary">₹{shop.gross_revenue.toLocaleString()}</Typography></TableCell>
                  <TableCell align="right" sx={{ borderBottom: idx === payoutsData.payouts.length - 1 ? 'none' : '1px solid #E5E7EB' }}><Typography fontWeight={600} color="primary.main">₹{shop.pending_payout.toLocaleString()}</Typography></TableCell>
                  <TableCell align="right" sx={{ borderBottom: idx === payoutsData.payouts.length - 1 ? 'none' : '1px solid #E5E7EB' }}>
                    <Button variant="contained" size="small" onClick={() => handleApprovePayout(shop.shop_id)} sx={{ bgcolor: '#10B981', '&:hover': { bgcolor: '#059669' }, fontWeight: 'bold' }}>
                      Approve Payout
                    </Button>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6, color: 'text.secondary', border: 'none' }}>
                    No pending payouts available.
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
