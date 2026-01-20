'use client';
import { createTheme } from '@mui/material/styles';
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

const theme = createTheme({
  typography: {
    fontFamily: roboto.style.fontFamily,
  },
  palette: {
    background: {
      default: '#F8F8F8', // Cor de fundo do seu CSS
    },
    primary: {
      main: '#1351B4', // --gov-blue
      dark: '#0C326F', // --gov-dark-blue
    },
    secondary: {
      main: '#F9D00F', // --gov-yellow
    },
    success: {
      main: '#009F4D', // --gov-green
    },
    text: {
      primary: '#333333',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        },
      },
    },
  },
});

export default theme;