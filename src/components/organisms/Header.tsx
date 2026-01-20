'use client';
import { AppBar, Toolbar, Container, Box, Button } from '@mui/material';
import { Logo } from '../atoms/Logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Header = () => {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <AppBar position="static" color="inherit" elevation={1} sx={{ borderBottom: '1px solid #e0e0e0' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Logo />
          
          <Box display="flex" gap={2}>
            <Link href="/" passHref style={{ textDecoration: 'none' }}>
              <Button 
                color="primary" 
                variant={isActive('/') ? 'contained' : 'text'}
                sx={{ borderRadius: '20px', fontWeight: 600 }}
              >
                Home
              </Button>
            </Link>

            <Link href="/upload" passHref style={{ textDecoration: 'none' }}>
              <Button 
                color="primary" 
                variant={isActive('/upload') ? 'contained' : 'text'}
                sx={{ borderRadius: '20px', fontWeight: 600 }}
              >
                Enviar Dados
              </Button>
            </Link>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};