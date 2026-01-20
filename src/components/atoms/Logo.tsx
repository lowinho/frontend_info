import { Typography, Box } from '@mui/material';
import Link from 'next/link';

export const Logo = () => {
  return (
    <Link href="/" style={{ textDecoration: 'none' }}>
      <Box display="flex" alignItems="center">
        <Typography variant="h4" component="span" fontWeight={900} color="primary.main">
          Info
        </Typography>
        <Typography variant="h4" component="span" fontWeight={900} sx={{ color: 'secondary.main' }}>
          .
        </Typography>
        <Typography variant="h4" component="span" fontWeight={900} sx={{ color: 'success.main' }}>
          Brasil
        </Typography>
      </Box>
    </Link>
  );
};