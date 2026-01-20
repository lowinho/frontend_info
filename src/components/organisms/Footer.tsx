import { Box, Typography } from '@mui/material';

export const Footer = () => {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: 'primary.dark', 
        color: 'white', 
        py: 3, 
        mt: 8,
        textAlign: 'center'
      }}
    >
      <Typography variant="body2">
        &copy; 2026 Info.Brasil - Todos os direitos reservados.
      </Typography>
    </Box>
  );
};