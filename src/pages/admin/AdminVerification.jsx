import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, CircularProgress, Chip, IconButton, Drawer, Divider, Avatar } from '@mui/material';
import { CheckCircle, XCircle, Clock, MapPin, Building2, Phone, X, AlertCircle } from 'lucide-react';
import api from '@/services/api';
import { useLocation } from 'react-router-dom';

export default function AdminVerification() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState([]);
  
  // Drawer/Approval state
  const [selectedShop, setSelectedShop] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const location = useLocation();

  // Tab state
  const [activeTab, setActiveTab] = useState(() => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('tab') === 'pending' ? 'Pending' : 'All';
  });

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/shop-requests');
      if (res.data?.success) setRequests(res.data.requests);
    } catch (e) {
      console.error("Failed to fetch shop requests", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleOpenReview = (shop) => {
    setSelectedShop(shop);
    setDrawerOpen(true);
  };

  const handleAction = async (actionStr) => {
    if (!selectedShop) return;
    try {
      setActionLoading(true);
      if (actionStr === 'approve') {
        await api.post('/admin/approve-shop', { request_id: selectedShop.request_id, action: 'approve' });
      } else {
        await api.post(`/admin/reject-shop?request_id=${selectedShop.request_id}&reason=Incomplete+Information`);
      }
      setDrawerOpen(false);
      fetchRequests(); // refresh list
    } catch (e) {
      alert(e.response?.data?.detail || "Action failed");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Box sx={{ flexGrow: 1 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight="bold">Shop Verification</Typography>
          <Typography variant="body2" color="text.secondary">Review and manage garage admissions to the platform.</Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: { xs: 2.5, md: 3 } }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1 }}>Pending Reviews</Typography>
                  <Typography variant="h3" fontWeight="bold" color="text.primary">{requests.length}</Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: '#FEF3C7', borderRadius: 2 }}>
                  <Clock size={24} color="#F59E0B" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' } }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: { xs: 2.5, md: 3 } }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 1 }}>Total Active</Typography>
                  <Typography variant="h3" fontWeight="bold" color="text.primary">1,204</Typography>
                </Box>
                <Box sx={{ p: 1.5, bgcolor: '#ECFDF5', borderRadius: 2 }}>
                  <CheckCircle size={24} color="#10B981" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Chip 
            label="All Garages" 
            onClick={() => setActiveTab('All')}
            sx={{ fontWeight: 600, color: activeTab === 'All' ? 'white' : 'text.secondary', bgcolor: activeTab === 'All' ? '#3B82F6' : 'transparent', borderColor: '#E5E7EB' }} 
            variant={activeTab === 'All' ? "filled" : "outlined"} 
          />
          <Chip 
            label={`Pending Review (${requests.filter(r => r.status === 'pending').length})`} 
            onClick={() => setActiveTab('Pending')}
            variant={activeTab === 'Pending' ? "filled" : "outlined"} 
            sx={{ fontWeight: 500, borderColor: '#E5E7EB', color: activeTab === 'Pending' ? 'white' : 'text.secondary', bgcolor: activeTab === 'Pending' ? '#3B82F6' : 'transparent' }} 
          />
          <Chip 
            label={`Active (${requests.filter(r => r.status === 'approved').length})`} 
            onClick={() => setActiveTab('Active')}
            variant={activeTab === 'Active' ? "filled" : "outlined"} 
            sx={{ fontWeight: 500, borderColor: '#E5E7EB', color: activeTab === 'Active' ? 'white' : 'text.secondary', bgcolor: activeTab === 'Active' ? '#3B82F6' : 'transparent' }} 
          />
          <Chip 
            label={`Suspended (${requests.filter(r => r.status === 'suspended').length})`} 
            onClick={() => setActiveTab('Suspended')}
            variant={activeTab === 'Suspended' ? "filled" : "outlined"} 
            sx={{ fontWeight: 500, borderColor: '#E5E7EB', color: activeTab === 'Suspended' ? 'white' : 'text.secondary', bgcolor: activeTab === 'Suspended' ? '#3B82F6' : 'transparent' }} 
          />
        </Box>

        <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
          {loading ? (
             <Box p={4} textAlign="center"><CircularProgress size={30} sx={{ color: '#3B82F6' }} /></Box>
          ) : requests.length > 0 ? (() => {
            const filteredRequests = requests.filter(r => {
              if (activeTab === 'All') return true;
              if (activeTab === 'Pending') return r.status === 'pending';
              if (activeTab === 'Active') return r.status === 'approved';
              if (activeTab === 'Suspended') return r.status === 'suspended';
              return true;
            });

            return filteredRequests.length > 0 ? (
            <Box>
              {filteredRequests.map((req, idx) => (
                <Box key={req.request_id} sx={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 3,
                  borderBottom: idx === requests.length - 1 ? 'none' : '1px solid #E5E7EB',
                  transition: 'background-color 0.2s', '&:hover': { bgcolor: '#F8FAFC' }
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Avatar sx={{ width: 48, height: 48, bgcolor: '#EFF6FF', color: '#3B82F6', fontWeight: 'bold' }}>
                      {req.shop_name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography fontWeight="bold" variant="subtitle1" color="text.primary">{req.shop_name}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5, color: 'text.secondary' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <MapPin size={14} />
                          <Typography variant="body2">{req.shop_location}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Building2 size={14} />
                          <Typography variant="body2">Auto Care Center</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {req.status === 'pending' && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#F59E0B', bgcolor: '#FEF3C7', px: 1.5, py: 0.5, borderRadius: 1.5 }}>
                        <AlertCircle size={14} />
                        <Typography variant="caption" fontWeight="bold">PENDING</Typography>
                      </Box>
                    )}
                    {req.status === 'approved' && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#10B981', bgcolor: '#ECFDF5', px: 1.5, py: 0.5, borderRadius: 1.5 }}>
                        <CheckCircle size={14} />
                        <Typography variant="caption" fontWeight="bold">ACTIVE</Typography>
                      </Box>
                    )}
                    {req.status === 'suspended' && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#EF4444', bgcolor: '#FEF2F2', px: 1.5, py: 0.5, borderRadius: 1.5 }}>
                        <XCircle size={14} />
                        <Typography variant="caption" fontWeight="bold">SUSPENDED</Typography>
                      </Box>
                    )}
                    <Button variant="contained" size="small" onClick={() => handleOpenReview(req)} sx={{ bgcolor: '#3B82F6', fontWeight: 'bold', '&:hover': { bgcolor: '#2563EB' } }}>View</Button>
                  </Box>
                </Box>
              ))}
            </Box>
            ) : (
              <Box p={8} textAlign="center">
                <Typography color="text.secondary">No matching shop applications at this time.</Typography>
              </Box>
            );
          })() : (
            <Box p={8} textAlign="center">
              <Typography color="text.secondary">No shop applications at this time.</Typography>
            </Box>
          )}
        </Card>
      </Box>

      {/* Slide-out Review Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 500, p: 0, bgcolor: '#F8FAFC' } }}
      >
        {selectedShop && (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: 'white', borderBottom: '1px solid #E5E7EB' }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Typography variant="h6" fontWeight="bold" color="text.primary">Review Application</Typography>
                  {selectedShop.status === 'pending' && <Chip label="PENDING" size="small" sx={{ bgcolor: '#FEF3C7', color: '#B45309', fontWeight: 600, height: 20, fontSize: '0.7rem' }} />}
                  {selectedShop.status === 'approved' && <Chip label="ACTIVE" size="small" sx={{ bgcolor: '#ECFDF5', color: '#10B981', fontWeight: 600, height: 20, fontSize: '0.7rem' }} />}
                  {selectedShop.status === 'suspended' && <Chip label="SUSPENDED" size="small" sx={{ bgcolor: '#FEF2F2', color: '#EF4444', fontWeight: 600, height: 20, fontSize: '0.7rem' }} />}
                </Box>
                <Typography variant="body2" color="text.secondary">Apply Date: {new Date(selectedShop.created_at).toLocaleDateString()}</Typography>
              </Box>
              <IconButton onClick={() => setDrawerOpen(false)}><X size={20} color="#64748B"/></IconButton>
            </Box>

            <Box sx={{ flexGrow: 1, overflow: 'auto', p: 4 }}>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={600} sx={{ mb: 2 }}>SHOP DETAILS</Typography>
              <Card sx={{ borderRadius: 4, border: '1px solid #E5E7EB', boxShadow: 'none', mb: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5, color: 'text.primary' }}>{selectedShop.shop_name}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mb: 2 }}>
                    <MapPin size={16} /><Typography variant="body2">{selectedShop.shop_location}</Typography>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1, color: 'text.primary' }}>Owner Information</Typography>
                  <Typography variant="body2" color="text.secondary">Name: <Typography component="span" fontWeight="bold" color="text.primary">{selectedShop.owner_name}</Typography></Typography>
                  <Typography variant="body2" color="text.secondary">Email: <Typography component="span" fontWeight="bold" color="text.primary">{selectedShop.mail}</Typography></Typography>
                  <Typography variant="body2" color="text.secondary">Phone: <Typography component="span" fontWeight="bold" color="text.primary">{selectedShop.phone_number}</Typography></Typography>
                </CardContent>
              </Card>

              <Typography variant="subtitle2" color="text.secondary" fontWeight={600} sx={{ mb: 2 }}>DOCUMENTATION</Typography>
              
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1, color: 'text.primary' }}>Business License</Typography>
              <Box sx={{ 
                height: 200, bgcolor: '#E2E8F0', borderRadius: 4, mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundImage: 'url("https://images.unsplash.com/photo-1616624467007-0a22a006db3a?w=800&auto=format&fit=crop")',
                backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #E5E7EB'
              }} />

              <Typography variant="body2" fontWeight={600} sx={{ mb: 1, color: 'text.primary' }}>Site & Infrastructure</Typography>
              <Grid container spacing={2}>
                {[1, 2].map((i) => (
                  <Grid item xs={6} key={i}>
                    <Box sx={{ 
                      height: 120, bgcolor: '#E2E8F0', borderRadius: 4,
                      backgroundImage: `url("https://images.unsplash.com/photo-1620610360677-1bd0f2b3bca4?w=400&auto=format&fit=crop")`,
                      backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #E5E7EB'
                    }} />
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Box sx={{ p: 4, bgcolor: 'white', borderTop: '1px solid #E5E7EB', display: 'flex', gap: 2 }}>
              {selectedShop.status === 'pending' ? (
                <>
                  <Button 
                    variant="outlined" fullWidth size="large" 
                    onClick={() => handleAction('reject')} disabled={actionLoading}
                    sx={{ color: '#EF4444', borderColor: '#EF4444', fontWeight: 'bold', '&:hover': { bgcolor: '#FEF2F2' } }}
                  >
                    Reject Application
                  </Button>
                  <Button 
                    variant="contained" fullWidth size="large"
                    onClick={() => handleAction('approve')} disabled={actionLoading}
                    sx={{ bgcolor: '#3B82F6', fontWeight: 'bold', '&:hover': { bgcolor: '#2563EB' } }}
                  >
                    {actionLoading ? <CircularProgress size={24} color="inherit" /> : 'Verify & Approve'}
                  </Button>
                </>
              ) : (
                <Button 
                  variant="outlined" fullWidth size="large" 
                  onClick={() => setDrawerOpen(false)}
                  sx={{ color: '#64748B', borderColor: '#CBD5E1', fontWeight: 'bold', '&:hover': { bgcolor: '#F8FAFC' } }}
                >
                  Close Drawer
                </Button>
              )}
            </Box>
          </Box>
        )}
      </Drawer>
    </Box>
  );
}
