import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, IconButton, TextField, Dialog, DialogTitle, DialogContent, DialogActions, CircularProgress, Chip } from '@mui/material';
import { Car, Plus, Trash2, Edit2, Disc, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function CustomerVehicles() {
  const { user } = useAuthStore();
  const customerId = user?.customer_id || 1; 

  const [loading, setLoading] = useState(true);
  const [vehicles, setVehicles] = useState([]);
  
  // Modal State
  const [openModal, setOpenModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    reg_number: '', manufacturer: '', model_no: '', color: ''
  });

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/vehicle/list/${customerId}`);
      if (res.data?.success) setVehicles(res.data.vehicles);
    } catch (e) {
      console.error("Failed to fetch vehicles", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (customerId) fetchVehicles();
  }, [customerId]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const payload = { ...formData, customer_id: customerId };
      const res = await api.post('/vehicle/create', payload);
      if (res.data?.vehicle_id) {
        setOpenModal(false);
        setFormData({ reg_number: '', manufacturer: '', model_no: '', color: '' });
        fetchVehicles(); // Refresh UI
      }
    } catch (e) {
      alert(e.response?.data?.detail || "Failed to add vehicle");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (vehicleId) => {
    if (!window.confirm("Are you sure you want to remove this vehicle?")) return;
    try {
      await api.delete(`/vehicle/delete/${vehicleId}`);
      fetchVehicles();
    } catch (e) {
      alert("Error deleting vehicle");
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">My Garage</Typography>
          <Typography variant="body2" color="text.secondary">Manage your registered vehicles and their service history.</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<Plus size={18} />} 
          onClick={() => setOpenModal(true)}
        >
          Add New Vehicle
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          {vehicles.map((v) => (
            <Grid item xs={12} md={6} lg={4} key={v.vehicle_id}>
              <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', position: 'relative' }}>
                <CardContent sx={{ p: 0 }}>
                  
                  {/* Vehicle Header */}
                  <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ p: 1.5, bgcolor: 'white', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <Car color="#4285F4" size={24} />
                      </Box>
                      <Box>
                        <Typography variant="h6" fontWeight="bold" sx={{ lineHeight: 1.2 }}>{v.manufacturer} {v.model_no}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                          <ShieldCheck size={14} color="#34A853" />
                          <Typography variant="caption" fontWeight={600} color="#34A853">Verified</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>

                  {/* Vehicle Details */}
                  <Box sx={{ p: 3 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">REG NUMBER</Typography>
                        <Chip label={v.reg_number.toUpperCase()} size="small" variant="outlined" sx={{ mt: 0.5, fontWeight: 'bold' }} />
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">COLOR</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                          <Box sx={{ width: 12, height: 12, borderRadius: '50%', border: '1px solid #E5E7EB', bgcolor: v.color?.toLowerCase() || '#ccc' }} />
                          <Typography variant="body2" fontWeight={500} sx={{ textTransform: 'capitalize' }}>{v.color || 'N/A'}</Typography>
                        </Box>
                      </Grid>
                    </Grid>
                    
                    <Box sx={{ mt: 3, pt: 2, borderTop: '1px dashed #E5E7EB', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                      <IconButton size="small" color="primary" sx={{ border: '1px solid #E5E7EB' }}>
                        <Edit2 size={16} />
                      </IconButton>
                      <IconButton size="small" color="error" sx={{ border: '1px solid #E5E7EB' }} onClick={() => handleDelete(v.vehicle_id)}>
                        <Trash2 size={16} />
                      </IconButton>
                    </Box>
                  </Box>

                </CardContent>
              </Card>
            </Grid>
          ))}
          
          {vehicles.length === 0 && (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8, bgcolor: 'white', borderRadius: 3, border: '1px dashed #CBD5E1' }}>
                <Car size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>No vehicles found</Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>Add your first motorcycle to start booking services.</Typography>
                <Button variant="outlined" onClick={() => setOpenModal(true)}>Add Vehicle</Button>
              </Box>
            </Grid>
          )}
        </Grid>
      )}

      {/* Add Vehicle Modal */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Register New Vehicle</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Enter your vehicle details strictly to enable smart service tracking.
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField 
                label="Registration Number (e.g., DL11AB1001)" 
                fullWidth variant="outlined" 
                value={formData.reg_number}
                onChange={e => setFormData({...formData, reg_number: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                label="Manufacturer (e.g., Honda, TVS)" 
                fullWidth variant="outlined" 
                value={formData.manufacturer}
                onChange={e => setFormData({...formData, manufacturer: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                label="Model (e.g., Activa 6G)" 
                fullWidth variant="outlined" 
                value={formData.model_no}
                onChange={e => setFormData({...formData, model_no: e.target.value})}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                label="Color" 
                fullWidth variant="outlined" 
                value={formData.color}
                onChange={e => setFormData({...formData, color: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenModal(false)} color="inherit">Cancel</Button>
          <Button 
            onClick={handleSave} 
            variant="contained"
            disabled={saving || !formData.reg_number || !formData.manufacturer}
          >
            {saving ? 'Saving...' : 'Save Vehicle'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
