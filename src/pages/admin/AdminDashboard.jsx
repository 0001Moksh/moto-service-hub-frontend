import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, CircularProgress, Chip, Button } from '@mui/material';
import { Store, Users, FileText, IndianRupee, TrendingUp, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '@/services/api';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total_customers: 0,
    total_vehicles: 0,
    total_bookings: 0,
    total_services: 0,
    total_shops: 0,
    total_revenue: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        // Fetch basic stats
        const resStats = await api.get('/admin/stats');
        let newStats = { ...resStats.data?.stats };
        
        // Fetch shops count via a lightweight call
        const resShops = await api.get('/admin/shop-requests');
        if(resShops.data?.success) {
           newStats.total_shops = resShops.data.requests.filter(r => r.status === 'approved').length;
        }

        // Fetch payouts to get total revenue
        const resPayouts = await api.get('/admin/payouts');
        if(resPayouts.data?.success) {
           newStats.total_revenue = resPayouts.data.platform_total_gross || 0;
        }

        setStats(prev => ({ ...prev, ...newStats }));
      } catch (e) {
        console.error("Failed to fetch admin stats", e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Mock data for charts
  const bookingTrends = [
    { day: 'Mon', bookings: 45 }, { day: 'Tue', bookings: 52 }, { day: 'Wed', bookings: 38 },
    { day: 'Thu', bookings: 65 }, { day: 'Fri', bookings: 85 }, { day: 'Sat', bookings: 110 }, { day: 'Sun', bookings: 95 }
  ];

  const revenueData = [
    { name: 'Week 1', revenue: 12000 }, { name: 'Week 2', revenue: 18000 },
    { name: 'Week 3', revenue: 15000 }, { name: 'Week 4', revenue: 25000 }
  ];

  if (loading) {
    return <Box display="flex" justifyContent="center" p={8}><CircularProgress /></Box>;
  }

  const kpis = [
    { label: 'Total Customers', value: stats.total_customers, trend: '+12%', icon: <Users size={20} color="#3B82F6" />, color: '#EFF6FF' },
    { label: 'Platform Revenue', value: `₹${stats.total_revenue.toLocaleString()}`, trend: '+8.5%', icon: <IndianRupee size={20} color="#10B981" />, color: '#ECFDF5' },
    { label: 'Total Bookings', value: stats.total_bookings, trend: '+22%', icon: <FileText size={20} color="#F59E0B" />, color: '#FEF3C7' },
    { label: 'Verified Shops', value: stats.total_shops, trend: '+4%', icon: <Store size={20} color="#8B5CF6" />, color: '#F5F3FF' }
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="text.primary">Analytics Overview</Typography>
          <Typography variant="body2" color="text.secondary">Track core performance metrics of Moto Service Hub.</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<Download size={16} />} sx={{ borderColor: '#E5E7EB', color: 'text.primary', '&:hover': { bgcolor: '#F8FAFC' } }}>
            Export Report
          </Button>
        </Box>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {kpis.map((kpi, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ p: 1.5, bgcolor: kpi.color, borderRadius: 2, display: 'flex' }}>
                    {kpi.icon}
                  </Box>
                  <Chip label={kpi.trend} size="small" sx={{ bgcolor: '#ECFDF5', color: '#10B981', fontWeight: 'bold' }} />
                </Box>
                <Typography variant="h3" fontWeight="bold" sx={{ mb: 0.5, color: 'text.primary' }}>{kpi.value}</Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>{kpi.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Daily Booking Trends Chart */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1, color: 'text.primary' }}>Daily Booking Trends</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>Service volume across the platform this week</Typography>
              
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={bookingTrends} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 500 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 500 }} dx={-10} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E5E7EB', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                    <Line type="monotone" dataKey="bookings" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: 'white' }} activeDot={{ r: 6, stroke: 'white', strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Breakdown Chart */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 1, color: 'text.primary' }}>Revenue Breakdown</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>Platform gross revenue per week</Typography>
              
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData} margin={{ top: 5, right: 0, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 500 }} dy={10} />
                    <Tooltip cursor={{ fill: '#F8FAFC' }} contentStyle={{ borderRadius: 12, border: '1px solid #E5E7EB', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="revenue" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
