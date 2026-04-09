import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Chip, CircularProgress, Divider, Avatar } from '@mui/material';
import { MapPin, Star, Phone, Clock, Calendar, CheckCircle } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/services/api';

export default function ShopDetails() {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const res = await api.get('/booking/available-shops');
        if (res.data.success) {
          const found = res.data.shops.find(s => s.shop_id.toString() === shopId);
          setShop(found);
        }
      } catch (error) {
        console.error("Failed to fetch shop:", error);
      } finally {
        setLoading(false);
      }
    };
    if (shopId) fetchShop();
  }, [shopId]);

  if (loading) {
    return <Box display="flex" justifyContent="center" p={8}><CircularProgress /></Box>;
  }

  if (!shop) {
    return <Typography color="error" p={4}>Garage not found.</Typography>;
  }

  const handleBook = () => {
    navigate(`/customer/book/${shopId}`);
  };

  return (
    <Box>
      {/* Hero Header */}
      <Box 
        sx={{ 
          height: { xs: 200, md: 350 },
          borderRadius: 4,
          overflow: 'hidden',
          position: 'relative',
          mb: 4,
          backgroundImage: 'url("https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=1200")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.4)' }} />
        <Box sx={{ position: 'absolute', bottom: 0, p: { xs: 3, md: 6 }, color: 'white', display: 'flex', flexDirection: 'column' }}>
          <Chip label="Open Now" size="small" color="success" sx={{ alignSelf: 'flex-start', mb: 2, fontWeight: 600 }} />
          <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>{shop.shop_name}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, opacity: 0.9 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Star size={18} fill="#F59E0B" color="#F59E0B" />
              <Typography fontWeight={600}>{shop.rating || "4.8"}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <MapPin size={18} />
              <Typography>{shop.shop_location}</Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {/* Main Content */}
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Our Service Packages</Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mb: 6 }}>
            {/* Package 1 */}
            <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">Comprehensive Full Service</Typography>
                    <Typography variant="body2" color="text.secondary">Complete vehicle diagnostic and fluids refresh</Typography>
                  </Box>
                  <Typography variant="h5" fontWeight="bold" color="primary.main">₹2,499</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Grid container spacing={2}>
                  {['Engine Oil Change', 'Oil Filter Replacement', 'Air Filter Clean', 'Washing & Polishing', 'Brake Pad Checking'].map((item, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircle size={16} color="#34A853" />
                        <Typography variant="body2">{item}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                <Box sx={{ mt: 3 }}>
                  <Button variant="outlined" onClick={handleBook}>Select Package</Button>
                </Box>
              </CardContent>
            </Card>

            {/* Package 2 */}
            <Card sx={{ borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: 'none' }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">Basic Essential Care</Typography>
                    <Typography variant="body2" color="text.secondary">Quick checkup for standard commutes</Typography>
                  </Box>
                  <Typography variant="h5" fontWeight="bold" color="primary.main">₹1,299</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Grid container spacing={2}>
                  {['Engine Oil Top Up', 'Chain Lubing', 'Washing', 'Electrical Check'].map((item, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircle size={16} color="#34A853" />
                        <Typography variant="body2">{item}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                <Box sx={{ mt: 3 }}>
                  <Button variant="outlined" onClick={handleBook}>Select Package</Button>
                </Box>
              </CardContent>
            </Card>
          </Box>

          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Verified Reviews (124)</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {[1, 2].map((review) => (
              <Box key={review} sx={{ display: 'flex', gap: 2 }}>
                <Avatar src={`https://i.pravatar.cc/150?img=${review * 10}`} />
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <Typography fontWeight="bold">Ramesh Kumar</Typography>
                    <Typography variant="caption" color="text.secondary">• 2 days ago</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Excellent service. The mechanic explained everything perfectly and the car feels brand new. Very reasonable pricing too.
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          {/* Action Sidebar */}
          <Card sx={{ position: 'sticky', top: 90, borderRadius: 3, border: '1px solid #E5E7EB', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Book Appointment</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Skip the waiting line by pre-booking a verified time slot at this garage.
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ bgcolor: '#F1F5F9', p: 1, borderRadius: 1 }}><Calendar size={18} color="#64748B" /></Box>
                <Typography variant="body2" fontWeight={500}>Available everyday</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                <Box sx={{ bgcolor: '#F1F5F9', p: 1, borderRadius: 1 }}><Clock size={18} color="#64748B" /></Box>
                <Typography variant="body2" fontWeight={500}>09:00 AM - 07:00 PM</Typography>
              </Box>
              
              <Button 
                variant="contained" 
                size="large" 
                fullWidth 
                onClick={handleBook}
                sx={{ py: 1.5, fontSize: '1.05rem', fontWeight: "bold" }}
              >
                Book Now 
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
