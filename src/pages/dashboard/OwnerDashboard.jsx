import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Grid, Card, CardContent, CircularProgress, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip,
  Button
} from '@mui/material';
import { TrendingUp, TrendingDown, Calendar, Wrench, CheckCircle, IndianRupee, Clock, Zap } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function OwnerDashboard() {
  const { user } = useAuthStore();
  const shopId = user?.shop?.shop_id || 1; 
  
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch Analytics
        const analyticsRes = await api.get(`/analytics/dashboard/${shopId}`);
        if(analyticsRes.data.success) {
          setAnalytics(analyticsRes.data.dashboard);
        }

        // Fetch Recent Jobs (Active)
        const jobsRes = await api.get(`/owner/jobs/${shopId}`);
        if(jobsRes.data.success) {
          const actives = jobsRes.data.jobs.filter(j => j.job_status !== 'completed').slice(0, 5);
          setRecentJobs(actives);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (shopId) fetchDashboardData();
  }, [shopId]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const stats = analytics ? [
    { 
      title: 'Total Bookings', 
      value: analytics.job_stats.total_jobs, 
      trend: '+12%', isUp: true,
      icon: <Calendar color="#4285F4" size={24} />,
      bgColor: '#E8F0FE'
    },
    { 
      title: 'Pending Requests', 
      value: analytics.job_stats.assigned, 
      trend: '4 Active', isUp: true,
      icon: <Clock color="#FBBC04" size={24} />,
      bgColor: '#FEF7E0'
    },
    { 
      title: 'Completed Services', 
      value: analytics.job_stats.completed, 
      trend: 'Total', isUp: true,
      icon: <CheckCircle color="#34A853" size={24} />,
      bgColor: '#E6F4EA'
    },
    { 
      title: 'Total Earnings', 
      value: `₹${analytics.revenue_stats.total_revenue.toLocaleString()}`, 
      trend: '+8.4%', isUp: true,
      icon: <IndianRupee color="#EA4335" size={24} />,
      bgColor: '#FCE8E6'
    }
  ] : [
    { title: 'Total Bookings', value: '1,284', trend: '+12%', isUp: true, icon: <Calendar color="#4285F4" size={24} />, bgColor: '#E8F0FE' },
    { title: 'Pending Requests', value: '42', trend: '4 Active', isUp: true, icon: <Clock color="#FBBC04" size={24} />, bgColor: '#FEF7E0' },
    { title: 'Completed Services', value: '892', trend: 'Total', isUp: true, icon: <CheckCircle color="#34A853" size={24} />, bgColor: '#E6F4EA' },
    { title: 'Total Earnings', value: '₹4,82,500', trend: '+8.4%', isUp: true, icon: <IndianRupee color="#EA4335" size={24} />, bgColor: '#FCE8E6' }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'assigned': return 'warning';
      case 'in_progress': return 'info';
      case 'completed': return 'success';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">Dashboard Overview</Typography>
          <Typography variant="body2" color="text.secondary">Welcome back, here's what's happening at your garage today.</Typography>
        </Box>
        <Button variant="contained" startIcon={<Zap size={18} />}>
          Quick Action
        </Button>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ bgcolor: stat.bgColor, p: 1.5, borderRadius: 2 }}>
                    {stat.icon}
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: stat.isUp ? '#E6F4EA' : '#FCE8E6', px: 1, py: 0.5, borderRadius: 1 }}>
                    {stat.isUp ? <TrendingUp size={14} color="#137333" /> : <TrendingDown size={14} color="#A50E0E" />}
                    <Typography variant="caption" sx={{ color: stat.isUp ? '#137333' : '#A50E0E', fontWeight: 600 }}>
                      {stat.trend}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 0.5 }}>{stat.value}</Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={500}>{stat.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Operations Grid */}
      <Grid container spacing={3}>
        {/* Recent Bookings Table */}
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">Recent Bookings</Typography>
                <Button size="small" variant="outlined">View All</Button>
              </Box>
              <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E5E7EB', borderRadius: 2 }}>
                <Table size="small">
                  <TableHead sx={{ bgcolor: '#F9FAFB' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>BOOKING ID</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>VEHICLE</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>ISSUES</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>STATUS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentJobs.length > 0 ? recentJobs.map((job) => (
                      <TableRow key={job.job_id} hover>
                        <TableCell sx={{ fontWeight: 500 }}>#{String(job.job_id).padStart(4, '0')}</TableCell>
                        <TableCell>{job.vehicle_reg}</TableCell>
                        <TableCell>
                          {job.issue_from_customer?.slice(0,2).join(', ') || 'General Checkup'}
                          {job.issue_from_customer?.length > 2 && '...'}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={job.job_status.toUpperCase()} 
                            size="small" 
                            color={getStatusColor(job.job_status)} 
                            sx={{ fontWeight: 600, fontSize: '0.7rem' }}
                          />
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                          No active bookings currently.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Live Workshop Status */}
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)', height: '100%', bgcolor: '#161C24', color: 'white' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">Live Workshop bays</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#34A853', animation: 'pulse 2s infinite' }} />
                  <Typography variant="caption">Live</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {[1, 2, 3].map((bay) => (
                  <Box key={bay} sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2, borderLeft: bay === 1 ? '4px solid #4285F4' : '4px solid #5F6368' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="subtitle2" fontWeight="bold">Bay {bay}</Typography>
                      <Chip 
                        label={bay === 1 ? "In Service" : "Available"} 
                        size="small" 
                        sx={{ 
                          height: 20, fontSize: '0.65rem', 
                          bgcolor: bay === 1 ? '#e8f0fe10' : '#f8f9fa10', 
                          color: bay === 1 ? '#4285F4' : '#9aa0a6' 
                        }} 
                      />
                    </Box>
                    {bay === 1 ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
                        <Wrench size={16} color="#9aa0a6" />
                        <Typography variant="body2" color="#9aa0a6">Honda City • Brake Pad Replacement</Typography>
                      </Box>
                    ) : (
                      <Typography variant="body2" color="#5F6368">No active vehicle.</Typography>
                    )}
                  </Box>
                ))}
              </Box>

            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
