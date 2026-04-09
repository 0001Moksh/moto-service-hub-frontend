import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, Button, CircularProgress } from '@mui/material';
import { Mail, Phone, Calendar, UserCheck } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function OwnerCustomers() {
  const { user } = useAuthStore();
  const shopId = user?.shop?.shop_id || 1; 

  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        // We derive basic customer list from recent services/jobs for now
        const res = await api.get(`/owner/jobs/${shopId}`);
        if (res.data.success) {
          const uniqueCustomers = [];
          const seenEmails = new Set();
          
          res.data.jobs.forEach(job => {
            if (job.customer_email && !seenEmails.has(job.customer_email)) {
              seenEmails.add(job.customer_email);
              uniqueCustomers.push({
                email: job.customer_email,
                lastVehicle: job.vehicle_reg,
                lastVisit: job.created_at,
                totalSpent: job.total_bill || 0,
                jobsCount: 1
              });
            } else if (job.customer_email) {
              const existing = uniqueCustomers.find(c => c.email === job.customer_email);
              if(existing) {
                 existing.jobsCount += 1;
                 existing.totalSpent += (job.total_bill || 0);
              }
            }
          });
          setCustomers(uniqueCustomers);
        }
      } catch (error) {
        console.error("Failed to fetch customers:", error);
      } finally {
        setLoading(false);
      }
    };

    if (shopId) fetchCustomers();
  }, [shopId]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">Customer Directory</Typography>
          <Typography variant="body2" color="text.secondary">View and manage all your garage clients.</Typography>
        </Box>
        <Button variant="contained" color="primary" startIcon={<Mail size={18} />}>
          Send Campaign
        </Button>
      </Box>

      <Card sx={{ borderRadius: 3, border: 'none', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
        <CardContent sx={{ p: 0 }}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: '#F9FAFB' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>CUSTOMER</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>CONTACT</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>LATEST VEHICLE</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>VISITS</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>LTV</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {customers.length > 0 ? customers.map((customer, index) => (
                    <TableRow key={index} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32, fontSize: '0.875rem' }}>
                            {customer.email.charAt(0).toUpperCase()}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600}>
                            {customer.email.split('@')[0]}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontSize: '0.8rem' }}>
                            <Mail size={12} /> {customer.email}
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={500}>{customer.lastVehicle}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <UserCheck size={14} color="#34A853" />
                          <Typography variant="body2" fontWeight={600}>{customer.jobsCount}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>
                        ₹{customer.totalSpent.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                        No customers found yet.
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
