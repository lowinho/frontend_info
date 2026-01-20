'use client'; // Necessário para MUI Theme Provider

import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '../src/theme/theme';
import { Header } from '../src/components/organisms/Header';
import { Footer } from '../src/components/organisms/Footer';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body style={{ backgroundColor: '#F8F8F8' }}>
        <ThemeProvider theme={theme}>
          {/* CssBaseline chuta o CSS padrão do navegador (Reset) */}
          <CssBaseline />
          
          <Header />
          {children}
          <Footer />
          
        </ThemeProvider>
      </body>
    </html>
  );
}