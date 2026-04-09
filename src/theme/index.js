import { createTheme } from '@mui/material/styles';

const fonts = "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif";

export const theme = createTheme({
  palette: {
    primary: {
      main: '#4285F4', // Google's primary blue
      light: '#80B4F8',
      dark: '#0358D0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#34A853', // Google's green
      light: '#65C27C',
      dark: '#1D7A39',
      contrastText: '#ffffff',
    },
    error: {
      main: '#EA4335', // Google's red
      light: '#EF7B73',
      dark: '#B31404',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#FBBC04', // Google's yellow
      dark: '#E29703',
      contrastText: '#000000',
    },
    background: {
      default: '#F8F9FA', // Lightest gray for app background
      paper: '#FFFFFF', // Pure white for cards/surfaces
    },
    text: {
      primary: '#202124',
      secondary: '#5F6368',
    },
    divider: '#DADCE0',
  },
  typography: {
    fontFamily: fonts,
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
      letterSpacing: '-0.01em',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.25rem',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
    },
    button: {
      textTransform: 'none', // Modern, non-uppercase buttons
      fontWeight: 500,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 8, // Modern rounded corners
  },
  spacing: 8, // Strict 8px spacing rule
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true, // Flat modern look by default unless hovered
      },
      styleOverrides: {
        root: {
          padding: '8px 24px',
          transition: 'all 0.2s ease-in-out',
        },
        contained: {
          '&:hover': {
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            transform: 'translateY(-1px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
          border: '1px solid #E8EAED',
          transition: 'box-shadow 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            transition: 'all 0.2s ease-in-out',
          },
        },
      },
    },
  },
});
