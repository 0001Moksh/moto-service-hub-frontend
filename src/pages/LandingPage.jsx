import React, { useState } from 'react';
import { 
  Box, Typography, Container, Grid, Card, CardContent, Button, 
  Accordion, AccordionSummary, AccordionDetails, Divider 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  Wrench, ChevronDown, CheckCircle2, TrendingUp, Users, Calendar, 
  ShieldCheck, Banknote, HelpCircle, FileText, Settings, PlaySquare
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const handleAccordion = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const THEME = {
    primary: '#0F172A',      // Extremely deep navy
    accent: '#B45309',       // Deep rich orange/brown
    accentHover: '#92400E',
    background: '#F8FAFC',   // Light gray
    textBase: '#334155',
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#FFFFFF', overflowX: 'hidden' }}>
      
      {/* 1. Navbar */}
      <Box sx={{ 
        position: 'sticky', top: 0, zIndex: 1100, bgcolor: 'white', 
        borderBottom: '1px solid #E2E8F0', py: 2 
      }}>
        <Container maxWidth="xl" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
            <img src="/logo.png" alt="MotoServiceHub Logo" style={{ height: '40px' }} />
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
            <Typography fontWeight={600} sx={{ cursor: 'pointer', color: THEME.textBase, '&:hover': { color: THEME.accent } }}>For Garages</Typography>
            <Typography fontWeight={600} sx={{ cursor: 'pointer', color: THEME.textBase, '&:hover': { color: THEME.accent } }}>Features</Typography>
            <Typography fontWeight={600} sx={{ cursor: 'pointer', color: THEME.textBase, '&:hover': { color: THEME.accent } }}>Pricing</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Typography 
               fontWeight={700} 
               onClick={() => navigate('/login')}
               sx={{ cursor: 'pointer', color: THEME.primary, '&:hover': { color: THEME.accent } }}
            >
              Login
            </Typography>
            <Button 
               variant="contained" onClick={() => navigate('/owner/register')}
               sx={{ bgcolor: THEME.accent, color: 'white', fontWeight: 700, px: 3, borderRadius: 1.5, '&:hover': { bgcolor: THEME.accentHover } }}
            >
              Join Now
            </Button>
          </Box>
        </Container>
      </Box>

      {/* 2. Hero Section */}
      <Box sx={{ bgcolor: THEME.background, pt: { xs: 8, md: 10 }, pb: { xs: 10, md: 14 }, position: 'relative', overflow: 'hidden' }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            {/* Hero Text */}
            <Grid item xs={12} md={6} sx={{ zIndex: 2 }}>
              <Typography variant="overline" fontWeight={700} sx={{ color: THEME.accent, letterSpacing: '1px', mb: 1, display: 'block' }}>
                ENGINEERED FOR EFFICIENCY
              </Typography>
              <Typography variant="h2" fontWeight="900" sx={{ color: THEME.primary, mb: 3, lineHeight: 1.1, letterSpacing: '-1px' }}>
                Grow Your Garage <br/>with MotoServiceHub
              </Typography>
              <Typography variant="h6" sx={{ color: THEME.textBase, mb: 5, maxWidth: 500, fontWeight: 400, lineHeight: 1.6 }}>
                The complete digital platform to manage bookings, mechanics, and customer payouts. Built by engineers, for master mechanics.
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Button 
                  size="large" variant="contained" 
                  onClick={() => navigate('/owner/register')}
                  sx={{ bgcolor: THEME.accent, '&:hover': { bgcolor: THEME.accentHover }, py: 1.5, px: 4, fontWeight: 700, borderRadius: 2 }}
                >
                  Join as a Partner <TrendingUp size={20} style={{ marginLeft: 8 }} />
                </Button>
                <Button 
                  size="large" variant="outlined" 
                  sx={{ borderColor: '#CBD5E1', color: THEME.primary, py: 1.5, px: 4, fontWeight: 700, borderRadius: 2, bgcolor: 'white', '&:hover': { bgcolor: '#F1F5F9' } }}
                >
                  View Demo
                </Button>
              </Box>
            </Grid>

            {/* Simulated Hero Dashboard Image Box */}
            <Grid item xs={12} md={6} sx={{ position: 'relative' }}>
              <Box sx={{ 
                bgcolor: '#0B1120', borderRadius: '16px 0 0 16px', ml: { md: 4 }, minHeight: 450, 
                position: 'relative', overflow: 'hidden', borderLeft: '1px solid #334155', borderTop: '1px solid #334155'
              }}>
                {/* Mock Header */}
                <Box sx={{ display: 'flex', gap: 1, p: 3, borderBottom: '1px solid #1E293B', alignItems: 'center' }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#EF4444' }} />
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#F59E0B' }} />
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#10B981' }} />
                  <Typography variant="caption" sx={{ ml: 4, color: '#64748B', fontWeight: 600 }}>Garage Dashboard</Typography>
                </Box>
                {/* Mock Side menu + Content */}
                <Box sx={{ display: 'flex', height: '100%' }}>
                  <Box sx={{ width: 60, borderRight: '1px solid #1E293B', p: 2, display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
                    <Users size={20} color="#64748B" /><Settings size={20} color="#64748B" /><FileText size={20} color="#64748B" />
                  </Box>
                  <Box sx={{ p: 4, flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ color: '#94A3B8', mb: 3 }}>TODAY'S WORK</Typography>
                    {[ 
                      { n: "Rahul Sharma", m: "CB350 Service", s: "In Progress", c: '#3B82F6' },
                      { n: "Aditya Verma", m: "Brake Repair", s: "Completed", c: '#10B981' },
                      { n: "Ajay Singh", m: "Oil Change", s: "Waiting", c: '#F59E0B' }
                    ].map((row, i) => (
                       <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', bgcolor: '#1E293B', p: 2.5, borderRadius: 2, mb: 2 }}>
                         <Typography fontWeight="bold" sx={{ color: 'white' }}>{row.n}</Typography>
                         <Typography sx={{ color: '#94A3B8' }}>{row.m}</Typography>
                         <Typography sx={{ color: row.c, fontWeight: 600 }}>{row.s}</Typography>
                       </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
              {/* Floating Badge */}
               <Box sx={{ 
                 position: 'absolute', bottom: -20, left: 20, bgcolor: THEME.primary, p: 2, borderRadius: 3, 
                 display: 'flex', alignItems: 'center', gap: 2, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)', border: '1px solid #1E293B'
               }}>
                 <Box sx={{ bgcolor: THEME.accent, p: 1, borderRadius: 1 }}><TrendingUp color="white" /></Box>
                 <Box>
                   <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600, display: 'block' }}>REVENUE GROWTH</Typography>
                   <Typography variant="h6" sx={{ color: 'white', fontWeight: 800 }}>+24% Avg.</Typography>
                 </Box>
               </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 2.5 Video Showcase */}
      <Box sx={{ bgcolor: '#0B1120', py: { xs: 8, md: 10 }, borderTop: '1px solid #1E293B', borderBottom: '1px solid #1E293B' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={900} sx={{ color: 'white', textAlign: 'center', mb: 2 }}>
            See The Platform in Action
          </Typography>
          <Typography variant="body1" sx={{ color: '#94A3B8', textAlign: 'center', mb: 6, maxWidth: 600, mx: 'auto' }}>
            Watch how MotoServiceHub transforms your garage operations from bookings to payouts in minutes.
          </Typography>
          <Box sx={{ 
            borderRadius: 6, overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', 
            border: `2px solid #1E293B`, position: 'relative', pt: '56.25%', bgcolor: 'black'
          }}>
            <video 
              src="/The_Smart_Bike_Shop_Solution.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              controls
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </Box>
        </Container>
      </Box>

      {/* 3. Statistics Strip */}
      <Box sx={{ bgcolor: THEME.primary, color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center" divider={<Divider orientation="vertical" flexItem sx={{ borderColor: '#334155', display: { xs: 'none', md: 'block' } }} />}>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" fontWeight={800} sx={{ mb: 1 }}>1,200+</Typography>
              <Typography variant="subtitle2" sx={{ color: '#94A3B8', letterSpacing: '1px' }}>ACTIVE GARAGES</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" fontWeight={800} sx={{ mb: 1 }}>4.8/5 <Typography component="span" sx={{ color: THEME.accent, fontWeight: 800, fontSize: '2rem' }}>★</Typography></Typography>
              <Typography variant="subtitle2" sx={{ color: '#94A3B8', letterSpacing: '1px' }}>AVG RATING</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" fontWeight={800} sx={{ mb: 1 }}>24/7</Typography>
              <Typography variant="subtitle2" sx={{ color: '#94A3B8', letterSpacing: '1px' }}>EXPERT SUPPORT</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 4. Why Partner with Us */}
      <Box sx={{ bgcolor: '#FFF', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Typography variant="h3" fontWeight={900} sx={{ color: THEME.primary, mb: 6 }}>
            Why <Typography component="span" variant="h3" fontWeight={900} sx={{ color: THEME.accent }}>Partner</Typography> with Us?
          </Typography>
          <Grid container spacing={3}>
            {[
              { t: "More Bookings", d: "Fill your service bays with a steady stream of verified customers from our nationwide network.", i: <Calendar color={THEME.accent} /> },
              { t: "Seamless Payouts", d: "Automated invoicing and instant bank transfers ensure you get paid on time, every time.", i: <Banknote color={THEME.accent} /> },
              { t: "Mechanic Management", d: "Assign tasks, track performance, and manage schedules through our specialized mechanic app.", i: <Users color={THEME.accent} /> },
              { t: "Dispute Resolution", d: "Comprehensive protection and a dedicated team to handle any customer or payment disputes.", i: <ShieldCheck color={THEME.accent} /> }
            ].map((f, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Card sx={{ height: '100%', border: '1px solid #E2E8F0', boxShadow: 'none', borderRadius: 4, transition: '0.3s', '&:hover': { boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)', borderColor: THEME.accent } }}>
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ width: 48, height: 48, bgcolor: THEME.background, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
                      {f.i}
                    </Box>
                    <Typography variant="h6" fontWeight={800} sx={{ mb: 2, color: THEME.primary }}>{f.t}</Typography>
                    <Typography variant="body2" sx={{ color: THEME.textBase, lineHeight: 1.6 }}>{f.d}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 5. Bento Box Features */}
      <Box sx={{ bgcolor: THEME.background, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={3}>
            {/* Left Big Panel */}
            <Grid item xs={12} md={7}>
               <Box sx={{ bgcolor: THEME.primary, borderRadius: 5, p: { xs: 4, md: 6 }, height: '100%', position: 'relative', overflow: 'hidden' }}>
                 <Typography variant="overline" sx={{ color: THEME.accent, fontWeight: 700, letterSpacing: '1px', mb: 1, display: 'block' }}>COMMAND CENTER</Typography>
                 <Typography variant="h3" fontWeight={900} sx={{ color: 'white', mb: 3, maxWidth: 400 }}>The Garage Owner Dashboard</Typography>
                 <Typography variant="body1" sx={{ color: '#94A3B8', mb: 4, maxWidth: 400 }}>
                   Full visibility into your operations. Monitor live bookings, staff attendance, and financial performance from any device.
                 </Typography>
                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><CheckCircle2 color={THEME.accent} size={20} /><Typography color="white" fontWeight={600}>Real-time revenue tracking</Typography></Box>
                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><CheckCircle2 color={THEME.accent} size={20} /><Typography color="white" fontWeight={600}>Automated customer reminders</Typography></Box>
                 </Box>
                 <Box sx={{ position: 'absolute', right: -20, bottom: -40, opacity: 0.5 }}>
                    <TrendingUp size={300} color="#1E293B" strokeWidth={1} />
                 </Box>
               </Box>
            </Grid>

            {/* Right Stack */}
            <Grid item xs={12} md={5}>
              <Grid container spacing={3} direction="column" sx={{ height: '100%' }}>
                {/* Mechanic Panel */}
                <Grid item xs={12}>
                  <Box sx={{ bgcolor: 'white', border: '1px solid #E2E8F0', borderRadius: 5, p: { xs: 4, md: 5 }, height: '100%' }}>
                    <Box sx={{ bgcolor: '#FEF3C7', width: 40, height: 40, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                       <Wrench color={THEME.accent} size={20} />
                    </Box>
                    <Typography variant="h5" fontWeight={800} sx={{ color: THEME.primary, mb: 1 }}>Mechanic Panel</Typography>
                    <Typography variant="body2" sx={{ color: THEME.textBase, mb: 3 }}>
                      A lightweight app for your technicians to log work, upload inspection photos, and update job status in real-time.
                    </Typography>
                    <Box sx={{ display: 'flex' }}>
                       <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#3B82F6', border: '2px solid white' }} />
                       <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#EF4444', ml: -1, border: '2px solid white' }} />
                       <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: THEME.accent, ml: -1, border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 'bold' }}>+5</Box>
                    </Box>
                  </Box>
                </Grid>
                {/* Integrated Payouts */}
                <Grid item xs={12}>
                  <Box sx={{ bgcolor: '#1E293B', borderRadius: 5, p: { xs: 4, md: 5 }, height: '100%' }}>
                    <Typography variant="h5" fontWeight={800} sx={{ color: 'white', mb: 1 }}>Integrated Payouts</Typography>
                    <Typography variant="body2" sx={{ color: '#94A3B8', mb: 3 }}>
                      Automated splitting of parts and labor costs. Direct deposit to your business account within 24 hours.
                    </Typography>
                    <Box sx={{ bgcolor: '#0F172A', p: 3, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                       <Typography sx={{ color: '#64748B', fontWeight: 600 }}>Total Earned</Typography>
                       <Typography sx={{ color: THEME.accent, fontWeight: 800, fontSize: '1.2rem' }}>₹24,500</Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 6. Pricing Hero */}
      <Box sx={{ bgcolor: THEME.primary, py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container sx={{ borderRadius: 6, overflow: 'hidden', border: '1px solid #1E293B' }}>
            <Grid item xs={12} md={6} sx={{ bgcolor: '#0B1120', p: { xs: 5, md: 8 } }}>
              <Typography variant="h3" fontWeight={900} sx={{ color: 'white', mb: 2 }}>Simple, Transparent Pricing</Typography>
              <Typography variant="body1" sx={{ color: '#94A3B8', mb: 4, lineHeight: 1.6 }}>
                No monthly subscription fees. No hidden setup costs. We only win when you win.
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: THEME.primary, p: 2, borderRadius: 2 }}>
                <CheckCircle2 color={THEME.accent} size={24} />
                <Typography sx={{ color: 'white', fontWeight: 600 }}>Cancel any time. No long-term contracts.</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} sx={{ bgcolor: 'white', p: { xs: 5, md: 8 }, textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
               <Typography variant="h2" fontWeight={900} sx={{ color: THEME.primary }}>15%</Typography>
               <Typography variant="h5" fontWeight={800} sx={{ color: THEME.textBase, mb: 1 }}>Commission Model</Typography>
               <Typography variant="body2" sx={{ color: '#64748B', mb: 4, maxWidth: 300 }}>
                 Standard fee per booking. Includes software access, customer support, and insurance coverage.
               </Typography>
               <Button 
                 variant="contained" size="large" fullWidth onClick={() => navigate('/owner/register')}
                 sx={{ bgcolor: THEME.accent, '&:hover': { bgcolor: THEME.accentHover }, py: 2, fontWeight: 800, fontSize: '1.1rem', borderRadius: 2 }}
               >
                 Join Now
               </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 7. FAQ */}
      <Box sx={{ bgcolor: '#FFFFFF', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={900} sx={{ color: THEME.primary, textAlign: 'center', mb: 6 }}>
            Frequently Asked Questions
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              { q: 'How does the verification process work?', a: 'We require proof of business registration, insurance, and professional certifications. Our team reviews all applications within 48 hours to ensure our network maintains high standards.' },
              { q: 'Can I manage multiple locations?', a: 'Yes, MotoServiceHub is built for scale. You can manage multiple garage sites and technicians from a single administrator dashboard.' },
              { q: 'Who handles the customer service?', a: 'We handle booking-related support, while your garage remains the primary point of contact for technical service inquiries.' }
            ].map((faq, i) => (
              <Accordion 
                key={i} 
                expanded={expanded === `panel${i}`} 
                onChange={handleAccordion(`panel${i}`)}
                sx={{ 
                  boxShadow: 'none', border: '1px solid #E2E8F0', borderRadius: '8px !important', 
                  '&:before': { display: 'none' } 
                }}
              >
                <AccordionSummary expandIcon={<ChevronDown color={THEME.accent} />} sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700} sx={{ color: THEME.primary }}>{faq.q}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 4, pt: 0 }}>
                  <Typography variant="body1" sx={{ color: THEME.textBase, lineHeight: 1.6 }}>{faq.a}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 8. Footer */}
      <Box sx={{ bgcolor: '#1E3A8A', color: 'white', pt: 8 }}>
        <Container maxWidth="xl">
          <Grid container spacing={4} sx={{ mb: 6 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <img src="/logo.png" alt="MotoServiceHub Logo" style={{ height: '40px', filter: 'brightness(0) invert(1)' }} />
              </Box>
              <Typography variant="body2" sx={{ color: '#93C5FD', maxWidth: 300, lineHeight: 1.6 }}>
                Precision engineering for modern garage management.
              </Typography>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 3, letterSpacing: '1px' }}>PLATFORM</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Features</Typography>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>For Mechanics</Typography>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Pricing</Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 3, letterSpacing: '1px' }}>COMPANY</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>About Us</Typography>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Careers</Typography>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Contact</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 3, letterSpacing: '1px' }}>LEGAL</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Privacy Policy</Typography>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Terms of Service</Typography>
                <Typography variant="body2" sx={{ color: '#93C5FD', cursor: 'pointer', '&:hover': { color: 'white' } }}>Cookie Settings</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
        <Box sx={{ bgcolor: '#172554', py: 3, mt: 4, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: '#60A5FA', letterSpacing: '1px' }}>
            © {new Date().getFullYear()} MOTOSERVICEHUB. PRECISION ENGINEERED FOR PERFORMANCE.
          </Typography>
        </Box>
      </Box>

    </Box>
  );
}
