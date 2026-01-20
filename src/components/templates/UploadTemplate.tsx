import { useState } from 'react';
import { 
  Container, Typography, Card, CardContent, Button, 
  TextField, Box, Alert, CircularProgress, Divider, Chip, Stack 
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SendIcon from '@mui/icons-material/Send';
import DescriptionIcon from '@mui/icons-material/Description';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { UploadResultData } from '@/src/types';
import { requestService } from '@/src/services/api';

export const UploadTemplate = () => {
  const [file, setFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reportData, setReportData] = useState<UploadResultData | null>(null);

  const handleFileUpload = async () => {
    if (!file) return;
    processUpload(file);
  };

  const handleTextUpload = async () => {
    if (!textInput.trim()) return;
    const blob = new Blob([textInput], { type: 'text/plain' });
    const textFile = new File([blob], `texto_manual_${Date.now()}.txt`, { type: 'text/plain' });
    processUpload(textFile);
  };

  const processUpload = async (fileToSend: File) => {
    setLoading(true);
    setError('');
    setReportData(null);

    try {
      const response = await requestService.uploadFile(fileToSend);
      if (response.success) {
        setReportData(response.data);
        setFile(null);
        setTextInput('');
      } else {
        setError(response.message || 'Erro desconhecido ao processar.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Erro de comunicação com a API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 10 }}>
      <Typography variant="h4" align="center" color="primary.dark" fontWeight={700} gutterBottom sx={{ mb: 5 }}>
        Enviar Dados para Anonimização
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
        
        {/* --- CARD ARQUIVO (Atualizado para Excel) --- */}
        <Box>
          <Card sx={{ height: '100%', borderTop: '4px solid #1351B4' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <DescriptionIcon color="primary" fontSize="large" />
                <Typography variant="h6" fontWeight="bold">Arquivo (Excel/CSV/TXT)</Typography>
              </Box>
              <Box 
                sx={{ 
                  border: '2px dashed #ccc', borderRadius: 2, p: 3, textAlign: 'center', 
                  bgcolor: '#fafafa', cursor: 'pointer', '&:hover': { bgcolor: '#f0f0f0' }
                }}
              >
                {/* ATUALIZADO: accept inclui .xlsx e .xls */}
                <input
                  type="file" accept=".csv,.txt,.xlsx,.xls" style={{ display: 'none' }} id="file-upload"
                  onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                />
                <label htmlFor="file-upload">
                  <Button variant="outlined" component="span" startIcon={<CloudUploadIcon />}>
                    Selecionar
                  </Button>
                </label>
                {file && <Typography variant="body2" sx={{ mt: 2, color: 'success.main', fontWeight: 'bold' }}>{file.name}</Typography>}
              </Box>
              <Button 
                variant="contained" fullWidth sx={{ mt: 3 }} 
                disabled={!file || loading} onClick={handleFileUpload}
              >
                {loading ? <CircularProgress size={24} /> : 'Processar Arquivo'}
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* --- CARD TEXTO --- */}
        <Box>
          <Card sx={{ height: '100%', borderTop: '4px solid #F9D00F' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <SendIcon color="secondary" fontSize="large" />
                <Typography variant="h6" fontWeight="bold">Texto Direto</Typography>
              </Box>
              <TextField
                multiline rows={6} fullWidth placeholder="Cole o texto aqui..." variant="outlined"
                value={textInput} onChange={(e) => setTextInput(e.target.value)}
              />
              <Button 
                variant="contained" color="secondary" fullWidth sx={{ mt: 3, color: 'black' }}
                disabled={!textInput || loading} onClick={handleTextUpload}
              >
                {loading ? <CircularProgress size={24} /> : 'Anonimizar Texto'}
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>}

      {/* --- RELATÓRIO --- */}
      {reportData && (
        <Box mt={6} component={Card} sx={{ borderLeft: '6px solid #009F4D', boxShadow: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box display="flex" alignItems="center" gap={2} mb={3}>
              <CheckCircleIcon color="success" sx={{ fontSize: 40 }} />
              <Box>
                <Typography variant="h5" color="success.main" fontWeight={700}>
                  Processamento Concluído
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  UUID: {reportData.process_uuid}
                </Typography>
              </Box>
            </Box>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 4 }}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>MÉTRICAS GERAIS</Typography>
                <Stack spacing={2}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#f5f5f5', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2">Arquivo:</Typography>
                    <Typography variant="body2" fontWeight="bold">{reportData.filename}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#f5f5f5', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2">Total Registros:</Typography>
                    <Chip label={reportData.total_records} size="small" variant="outlined" />
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#fff3e0', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2" color="warning.dark" fontWeight="bold">Anonimizados:</Typography>
                    <Chip label={reportData.records_anonymized} color="warning" size="small" />
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#e3f2fd', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2">Tempo:</Typography>
                    <Chip icon={<AccessTimeIcon fontSize="small" />} label={`${reportData.processing_time_seconds}s`} color="primary" variant="outlined" size="small" />
                  </Box>
                </Stack>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>DADOS SENSÍVEIS DETECTADOS</Typography>
                <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 2, p: 2, minHeight: '180px', display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 1 }}>
                  {Object.entries(reportData.pii_detected).map(([key, value]) => (
                    <Chip key={key} label={`${key}: ${value}`} color="error" sx={{ fontWeight: 'bold' }} />
                  ))}
                  {Object.keys(reportData.pii_detected).length === 0 && (
                     <Box width="100%" display="flex" flexDirection="column" alignItems="center" justifyContent="center" mt={4} color="text.disabled">
                        <CheckCircleIcon fontSize="large" />
                        <Typography variant="body2">Dados limpos.</Typography>
                     </Box>
                  )}
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Box>
      )}
    </Container>
  );
};