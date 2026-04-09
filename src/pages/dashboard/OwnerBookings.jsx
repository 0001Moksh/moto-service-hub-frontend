import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Tabs, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, IconButton, Button, CircularProgress } from '@mui/material';
import { Eye, CheckCircle, Clock, Search } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function OwnerBookings() {
  const { user } = useAuthStore();
  const shopId = user?.shop?.shop_id || 1; 

  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    fetchJobs();
  }, [shopId]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/owner/jobs/${shopId}`);
      if (res.data.success) {
        setJobs(res.data.jobs);
      }
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const markReceived = async (jobId) => {
    try {
       await api.post(`/owner/job/${jobId}/bike-received`);
       fetchJobs();
    } catch(e) {
       console.error("Error updating", e);
    }
  }

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const getFilteredJobs = () => {
    switch(tabValue) {
      case 1: return jobs.filter(j => j.job_status === 'assigned');
      case 2: return jobs.filter(j => j.job_status === 'in_progress');
      case 3: return jobs.filter(j => j.job_status === 'completed');
      default: return jobs;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'assigned': return 'warning';
      case 'in_progress': return 'info';
      case 'completed': return 'success';
      default: return 'default';
    }
  };

  const filteredJobs = getFilteredJobs();

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">Service Bookings</Typography>
          <Typography variant="body2" color="text.secondary">Manage your garage workflow and vehicle statuses.</Typography>
        </Box>
        <Button variant="contained" color="primary" startIcon={<Search size={18} />}>
          Search VIN / Number
        </Button>
      </Box>

      <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3, pt: 2 }}>
            <Tabs value={tabValue} onChange={handleTabChange} sx={{ '& .MuiTab-root': { py: 2, fontWeight: 600 } }}>
              <Tab label={`All Bookings (${jobs.length})`} />
              <Tab label={`Assigned (${jobs.filter(j=>j.job_status==='assigned').length})`} />
              <Tab label={`In Progress (${jobs.filter(j=>j.job_status==='in_progress').length})`} />
              <Tab label={`Completed (${jobs.filter(j=>j.job_status==='completed').length})`} />
            </Tabs>
          </Box>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: '#F9FAFB' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>JOB ID</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>VEHICLE</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>MECHANIC</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>SERVICE DATE & TIME</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>STATUS</TableCell>
                    <TableCell sx={{ fontWeight: 600 }} align="right">ACTIONS</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredJobs.length > 0 ? filteredJobs.map((job) => (
                    <TableRow key={job.job_id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>#{String(job.job_id).padStart(4, '0')}</TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>{job.vehicle_reg}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {job.issue_from_customer?.slice(0,1).join('') || 'General Routine'}
                        </Typography>
                      </TableCell>
                      <TableCell>{job.mechanic_name || 'Unassigned'}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Clock size={14} color="#5f6368" />
                          {new Date(job.created_at).toLocaleDateString()}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={job.job_status.replace('_', ' ').toUpperCase()} 
                          size="small" 
                          color={getStatusColor(job.job_status)} 
                          sx={{ fontWeight: 600, fontSize: '0.7rem' }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        {job.job_status === 'assigned' && !job.bike_received_at && (
                          <Button 
                            variant="outlined" 
                            size="small" 
                            color="success" 
                            startIcon={<CheckCircle size={14} />}
                            onClick={() => markReceived(job.job_id)}
                            sx={{ mr: 1 }}
                          >
                            Receive
                          </Button>
                        )}
                        <IconButton size="small" color="primary">
                          <Eye size={18} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                        No bookings found for the selected filter.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
