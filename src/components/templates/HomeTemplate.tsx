import { AccessRequest } from '@/src/types';
import { Container, Typography, Box, CircularProgress, Alert } from '@mui/material';
import { MessageCard } from '../molecules/MessageCard';

// Definimos o que o Template precisa para funcionar
interface HomeTemplateProps {
  requests: AccessRequest[];
  loading: boolean;
  error: string;
}

export const HomeTemplate = ({ requests, loading, error }: HomeTemplateProps) => {
  return (
    <Container component="main" maxWidth="lg" sx={{ mt: 5, minHeight: '60vh' }}>
      <Typography 
        variant="h4" 
        component="h1" 
        align="center" 
        color="primary.dark" 
        fontWeight={700}
        gutterBottom
        sx={{ mb: 5 }}
      >
        Mensagens Recebidas (LGPD)
      </Typography>

      {/* Estado de Carregamento */}
      {loading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {/* Estado de Erro */}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>
      )}

      {/* Estado de Sucesso (Lista) */}
      {!loading && !error && (
        <Box display="flex" flexDirection="column" gap={3}>
          {requests.map((req) => (
            <MessageCard key={req.id} data={req} />
          ))}
          
          {requests.length === 0 && (
            <Typography align="center" color="text.secondary">
              Nenhuma solicitação encontrada no banco de dados.
            </Typography>
          )}
        </Box>
      )}
    </Container>
  );
};