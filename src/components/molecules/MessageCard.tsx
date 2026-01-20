import { AccessRequest } from '../../types'; // Ajuste o caminho do import conforme seu projeto
import { Card, CardContent, Typography, Box } from '@mui/material';
import { format } from 'date-fns';

interface MessageCardProps {
  data: AccessRequest;
}

export const MessageCard = ({ data }: MessageCardProps) => {
  const formattedDate = data.proccess_date 
    ? format(new Date(data.proccess_date), 'dd/MM/yyyy')
    : 'Data desconhecida';

  return (
    <Card 
      sx={{ 
        borderLeft: '5px solid #1351B4',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4
        }
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1} flexWrap="wrap">
          <Typography variant="h6" color="primary.main" fontWeight={700}>
            Solicitação #{data.id}
          </Typography>
          
          <Typography variant="caption" color="text.secondary">
            Processado em: {formattedDate}
          </Typography>
        </Box>

        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'justify' }}>
          {data.text_formatted}
        </Typography>
      </CardContent>
    </Card>
  );
};