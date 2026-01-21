import { Box, Typography, Chip } from '@mui/material';

interface MetricProps {
  label: string;
  value: string | number;
  highlight?: boolean;
}

export const Metric = ({ label, value, highlight = false }: MetricProps) => {
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      sx={{
        bgcolor: highlight ? '#FFF3E0' : '#F5F5F5',
        p: 1.5,
        borderRadius: 1,
      }}
    >
      <Typography
        variant="body2"
        fontWeight={highlight ? 'bold' : 400}
      >
        {label}
      </Typography>

      <Chip
        label={value}
        size="small"
        color={highlight ? 'error' : 'default'}
      />
    </Box>
  );
};
export default Metric;