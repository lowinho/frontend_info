import { Box, Typography, Divider } from '@mui/material';

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.dark',
        color: 'white',
        py: 3,
        textAlign: 'center',
      }}
    >
      <Divider sx={{ mb: 2, borderColor: 'rgba(255,255,255,0.2)' }} />

      <Typography variant="body2" fontWeight={500}>
        © 2026 Info.Brasil
      </Typography>

      <Typography variant="caption" sx={{ opacity: 0.85 }}>
        Plataforma para Análise de Pedidos de Acesso à Informação — LGPD
      </Typography>
    </Box>
  );
};
