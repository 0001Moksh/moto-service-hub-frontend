import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, InputAdornment, Grid, Card, CardContent, CardMedia, Button, Chip, CircularProgress } from '@mui/material';
import { Search, MapPin, Star, Wrench, Droplet, Disc, AlertTriangle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import api from '@/services/api';

export default function CustomerHome() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await api.get('/booking/available-shops');
        if (res.data.success) {
          setShops(res.data.shops);
        }
      } catch (error) {
        console.error("Failed to fetch shops:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchShops();
  }, []);

  const serviceCategories = [
    { title: 'Oil Change', icon: <Droplet color="#4285F4" />, color: '#E8F0FE' },
    { title: 'General Service', icon: <Wrench color="#34A853" />, color: '#E6F4EA' },
    { title: 'Brake Service', icon: <Disc color="#EA4335" />, color: '#FCE8E6' },
    { title: 'RSA', icon: <AlertTriangle color="#FBBC04" />, color: '#FEF7E0' }
  ];

  const filteredShops = shops.filter(shop => 
    shop.shop_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    shop.shop_location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box>
      {/* Search Header */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>
          What does your vehicle need today?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Find the best service centers and mechanics near you.
        </Typography>
        
        <TextField
          fullWidth
          placeholder="Search for garages, services, or locations..."
          variant="outlined"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ 
            bgcolor: 'white', 
            borderRadius: 2,
            '& .MuiOutlinedInput-root': { borderRadius: 2 }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={20} color="#94A3B8" />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Service Categories */}
      <Grid container spacing={2} sx={{ mb: 6 }}>
        {serviceCategories.map((cat, idx) => (
          <Grid item xs={6} sm={3} key={idx}>
            <Card 
              sx={{ 
                borderRadius: 3, 
                border: '1px solid #E5E7EB', 
                boxShadow: 'none', 
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': { borderColor: 'primary.main', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }
              }}
            >
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3 }}>
                <Box sx={{ bgcolor: cat.color, p: 2, borderRadius: 2, mb: 1.5 }}>
                  {cat.icon}
                </Box>
                <Typography variant="subtitle2" fontWeight="bold">{cat.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Promotional Banner */}
      <Card sx={{ borderRadius: 4, mb: 6, position: 'relative', overflow: 'hidden', bgcolor: '#0F172A', color: 'white' }}>
        <Box 
          sx={{ 
            position: 'absolute', top: 0, right: 0, bottom: 0, width: '50%',
            backgroundImage: 'url("https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000")',
            backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.6
          }} 
        />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(15,23,42,1) 40%, rgba(15,23,42,0) 100%)' }} />
        
        <CardContent sx={{ position: 'relative', p: { xs: 4, md: 6 }, zIndex: 1, width: { xs: '100%', md: '60%' } }}>
          <Chip label="LIMITED TIME OFFERS" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mb: 2, fontWeight: 600 }} />
          <Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>Monsoon Safety Package</Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mb: 4, maxWidth: 400 }}>
            Ensure your brakes and tires are rain-ready with our comprehensive 12-point inspection.
          </Typography>
          <Button variant="contained" size="large" sx={{ bgcolor: '#F59E0B', color: 'white', '&:hover': { bgcolor: '#D97706' } }}>
            Claim Offer
          </Button>
        </CardContent>
      </Card>

      {/* Recommended Garages */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 0.5 }}>Recommended Garages Near You</Typography>
          <Typography variant="body2" color="text.secondary">Top-rated service centers around your location.</Typography>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredShops.length > 0 ? filteredShops.map((shop) => (
            <Grid item xs={12} md={4} key={shop.shop_id}>
              <Card sx={{ 
                borderRadius: 3, 
                border: '1px solid #E5E7EB', 
                boxShadow: 'none',
                transition: 'all 0.2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }
              }}>
                <CardMedia
                  component="img"
                  height="160"
                  image={`https://images.unsplash.com/photo-1613214149922-f18076647bf0?auto=format&fit=crop&q=80&w=400&h=200`}
                  alt={shop.shop_name}
                />
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="h6" fontWeight="bold">{shop.shop_name}</Typography>
                    <Chip size="small" icon={<Star size={14} fill="#F59E0B" color="#F59E0B" />} label={shop.rating || "4.8"} sx={{ bgcolor: '#FEF3C7', color: '#B45309', fontWeight: 600 }} />
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mb: 2 }}>
                    <MapPin size={16} />
                    <Typography variant="body2">{shop.shop_location}</Typography>
                  </Box>
                  
                  <Button 
                    variant="outlined" 
                    fullWidth 
                    endIcon={<ArrowRight size={16} />}
                    onClick={() => navigate(`/customer/shop/${shop.shop_id}`)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          )) : (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8, bgcolor: 'white', borderRadius: 3, border: '1px solid #E5E7EB' }}>
                <Typography color="text.secondary">No garages found matching your search.</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      )}
    </Box>
  );
}
