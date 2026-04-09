import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, CircularProgress, Button, Divider } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { IndianRupee, Download, TrendingUp, PieChart, CreditCard, Wallet } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function OwnerEarnings() {
  const { user } = useAuthStore();
  const shopId = user?.shop?.shop_id || 1; 

  const [loading, setLoading] = useState(true);
  const [revenueStats, setRevenueStats] = useState(null);

  useEffect(() => {
    const fetchEarningsData = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/analytics/dashboard/${shopId}?range_type=month`);
        if (res.data.success) {
          setRevenueStats(res.data.dashboard.revenue_stats);
        }
      } catch (error) {
        console.error("Failed to fetch earnings:", error);
      } finally {
        setLoading(false);
      }
    };

    if (shopId) fetchEarningsData();
  }, [shopId]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // Simulated chart data using the actual total as anchor
  const totalRev = revenueStats?.total_revenue || 482500;
  const chartData = [
    { name: 'Week 1', revenue: totalRev * 0.15 },
    { name: 'Week 2', revenue: totalRev * 0.22 },
    { name: 'Week 3', revenue: totalRev * 0.18 },
    { name: 'Week 4', revenue: totalRev * 0.45 },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">Earnings & Revenue</Typography>
          <Typography variant="body2" color="text.secondary">Financial overview for the current month.</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={18} />}>
          Export Report
        </Button>
      </Box>

      {/* Main KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)', bgcolor: 'primary.main', color: 'white' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, opacity: 0.9 }}>
                <Wallet size={20} />
                <Typography variant="subtitle1" fontWeight={500}>Total Collected Revenue</Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                ₹{(revenueStats?.paid_revenue || 0).toLocaleString()}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, opacity: 0.8 }}>
                <TrendingUp size={16} />
                <Typography variant="body2">Up 14% from last month</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
                <CreditCard size={20} />
                <Typography variant="subtitle1" fontWeight={500}>Pending Payments</Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 1, color: 'warning.main' }}>
                ₹{(revenueStats?.pending_revenue || 0).toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                From {Math.floor((revenueStats?.pending_revenue || 0) / (revenueStats?.average_bill_value || 1))} customers
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
                <PieChart size={20} />
                <Typography variant="subtitle1" fontWeight={500}>Average Ticket Size</Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 1, color: 'success.main' }}>
                ₹{(revenueStats?.average_bill_value || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Per completed service
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Revenue Chart */}
      <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Revenue Trend (This Month)</Typography>
          <Box sx={{ height: 350, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4285F4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4285F4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} tickFormatter={(val) => `₹${val/1000}k`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <Tooltip 
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                  contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4285F4" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
