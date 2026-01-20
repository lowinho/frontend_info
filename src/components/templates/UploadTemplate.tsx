import { useState } from 'react';
import {
  Container, Typography, Card, CardContent, Button,
  TextField, Box, Alert, CircularProgress, Divider, Chip, Stack,
  IconButton,
  Tooltip
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SendIcon from '@mui/icons-material/Send';
import DescriptionIcon from '@mui/icons-material/Description';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { UploadResultData } from '@/src/types';
import { requestService } from '@/src/services/api';
import { Close } from '@mui/icons-material';

export const UploadTemplate = () => {
  const [file, setFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reportData, setReportData] = useState<UploadResultData | null>(null);
  const isFileLocked = !!textInput.trim()
  const isTextLocked = !!file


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
    setLoading(true)
    setError('')
    setReportData(null)

    try {
      // 1️⃣ Upload
      const uploadResponse = await requestService.uploadFile(fileToSend)

      if (!uploadResponse.success) {
        setError(uploadResponse.message || 'Erro ao processar arquivo.')
        return
      }

      const processUuid = uploadResponse.data.process_uuid

      // 2️⃣ Buscar relatório
      const reportResponse = await requestService.getReport(processUuid)

      if (!reportResponse.success) {
        setError(reportResponse.message || 'Erro ao buscar relatório.')
        return
      }

      // 3️⃣ Atualizar estado com o relatório completo
      setReportData(reportResponse.data)

      // 4️⃣ Limpeza
      setFile(null)
      setTextInput('')

    } catch (err: any) {
      console.error(err)

      if (err.response?.data?.message) {
        setError(err.response.data.message)
      } else {
        setError('Erro de comunicação com a API.')
      }
    } finally {
      setLoading(false)
    }
  }

  const allowedExtensions = ['csv', 'txt', 'xlsx', 'xls']
  const allowedMimeTypes = [
    'text/csv',
    'text/plain',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    const extension = selectedFile.name.split('.').pop()?.toLowerCase()

    if (
      !extension ||
      !allowedExtensions.includes(extension) ||
      !allowedMimeTypes.includes(selectedFile.type)
    ) {
      alert('Tipo de arquivo não permitido. Envie apenas CSV, TXT, XLS ou XLSX.')
      e.target.value = '' // limpa o input
      setFile(null)
      return
    }

    setFile(selectedFile)
  }

  const handleClearFile = () => {
    setFile(null)

    const input = document.getElementById('file-upload') as HTMLInputElement
    if (input) input.value = ''
  }


  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 10 }}>
      <Typography variant="h4" align="center" color="primary.dark" fontWeight={700} gutterBottom sx={{ mb: 5 }}>
        Enviar Dados para Análise
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>

        {/* --- CARD ARQUIVO (Atualizado para Excel) --- */}
        <Box>
          <Card sx={{ height: '100%', borderTop: '4px solid #1351B4' }}>
            {isFileLocked && (
              <Alert severity="info" sx={{ mt: 2 }}>
                Limpe o texto para habilitar o envio de arquivo.
              </Alert>
            )}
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
                  type="file"
                  accept=".csv,.txt,.xlsx,.xls"
                  style={{ display: 'none' }}
                  id="file-upload"
                  disabled={isFileLocked}
                  onChange={handleFileChange}
                />
                <label htmlFor="file-upload">
                  <Button
                    variant="outlined"
                    component="span"
                    startIcon={<CloudUploadIcon />}
                    disabled={isFileLocked}
                  >
                    Selecionar
                  </Button>
                </label>
                {file && (
                  <Box
                    sx={{
                      mt: 2,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      bgcolor: '#e8f5e9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'success.main',
                        fontWeight: 'bold',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '85%',
                      }}
                      title={file.name}
                    >
                      {file.name}
                    </Typography>

                    <Tooltip title="Remover arquivo">
                      <IconButton size="small" color="error" onClick={handleClearFile}>
                        <Close fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                )}
              </Box>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 3 }}
                disabled={!file || loading || isFileLocked}
                onClick={handleFileUpload}
              >
                {loading ? <CircularProgress size={24} /> : 'Processar Arquivo'}
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* --- CARD TEXTO --- */}
        <Box>
          <Card sx={{ height: '100%', borderTop: '4px solid #F9D00F' }}>
            {isTextLocked && (
              <Alert severity="info" sx={{ mt: 2 }}>
                Remova o arquivo para habilitar o texto.
              </Alert>
            )}
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <SendIcon color="secondary" fontSize="large" />
                <Typography variant="h6" fontWeight="bold">Texto Direto</Typography>
              </Box>
              <TextField
                multiline
                rows={6}
                fullWidth
                placeholder="Cole o texto aqui..."
                variant="outlined"
                value={textInput}
                disabled={isTextLocked}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <Button
                variant="contained"
                color="secondary"
                fullWidth
                sx={{ mt: 3, color: 'black' }}
                disabled={!textInput || loading || isTextLocked}
                onClick={handleTextUpload}
              >
                {loading ? <CircularProgress size={24} /> : 'Analisar Texto'}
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

            {/* ===== HEADER ===== */}
            <Box display="flex" alignItems="center" gap={2} mb={3}>
              <CheckCircleIcon color="success" sx={{ fontSize: 40 }} />
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  Resultado da Análise
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ID do Processo: {reportData.process_uuid}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Arquivo analisado: {reportData.file_info.filename} ({reportData.file_info.file_type.toUpperCase()})
                </Typography>
              </Box>
            </Box>

            {/* ===== CLASSIFICAÇÃO PRINCIPAL ===== */}
            <Alert
              severity={reportData.processing_stats.total_pii_detected > 0 ? 'error' : 'success'}
              sx={{ mb: 4 }}
            >
              <Typography fontWeight="bold">
                {reportData.processing_stats.total_pii_detected > 0
                  ? 'PEDIDO NÃO APTO PARA PUBLICAÇÃO'
                  : 'PEDIDO APTO PARA PUBLICAÇÃO'}
              </Typography>
              <Typography variant="body2">
                {reportData.processing_stats.total_pii_detected > 0
                  ? 'Foram identificadas informações pessoais no conteúdo do pedido. De acordo com os critérios definidos pela CGDF, pedidos contendo dados pessoais não devem ser classificados como públicos.'
                  : 'Nenhuma informação pessoal foi identificada. O pedido pode ser classificado como público.'}
              </Typography>
            </Alert>

            <Divider sx={{ mb: 4 }} />

            {/* ===== GRID PRINCIPAL ===== */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>

              {/* ===== MÉTRICAS ===== */}
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  INDICADORES DA ANÁLISE
                </Typography>

                <Stack spacing={2}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#f5f5f5', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2">Total de Registros Avaliados</Typography>
                    <Chip label={reportData.file_info.total_records} size="small" />
                  </Box>

                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#fff3e0', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2" fontWeight="bold">
                      Ocorrências de Dados Pessoais
                    </Typography>
                    <Chip
                      label={reportData.processing_stats.total_pii_detected}
                      color={reportData.processing_stats.total_pii_detected > 0 ? 'error' : 'success'}
                      size="small"
                    />
                  </Box>

                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#e3f2fd', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2">Tempo de Processamento</Typography>
                    <Chip
                      icon={<AccessTimeIcon fontSize="small" />}
                      label={`${reportData.processing_stats.processing_time_seconds}s`}
                      color="primary"
                      variant="outlined"
                      size="small"
                    />
                  </Box>

                  <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ bgcolor: '#f3e5f5', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="body2">Taxa de Incidência de Dados Pessoais</Typography>
                    <Chip
                      label={`${reportData.processing_stats.pii_rate_percentage.toFixed(1)}%`}
                      color="secondary"
                      size="small"
                    />
                  </Box>
                </Stack>
              </Box>

              {/* ===== JUSTIFICATIVA ===== */}
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  JUSTIFICATIVA DA CLASSIFICAÇÃO
                </Typography>

                <Box
                  sx={{
                    border: '1px solid #e0e0e0',
                    borderRadius: 2,
                    p: 2,
                    minHeight: '180px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1,
                    alignContent: 'flex-start',
                  }}
                >
                  {reportData.pii_breakdown.map(item => (
                    <Chip
                      key={item.type}
                      label={`${item.description} (${item.count})`}
                      color="error"
                      sx={{ fontWeight: 'bold' }}
                    />
                  ))}

                  {reportData.pii_breakdown.length === 0 && (
                    <Box
                      width="100%"
                      display="flex"
                      flexDirection="column"
                      alignItems="center"
                      justifyContent="center"
                      mt={4}
                      color="text.disabled"
                    >
                      <CheckCircleIcon fontSize="large" />
                      <Typography variant="body2">
                        Nenhuma informação pessoal foi identificada.
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>

            {/* ===== AVALIAÇÃO LGPD ===== */}
            <Divider sx={{ my: 4 }} />

            <Alert
              severity={
                reportData.risk_assessment.level === 'CRÍTICO'
                  ? 'error'
                  : reportData.risk_assessment.level === 'ALTO'
                    ? 'warning'
                    : 'success'
              }
            >
              <Typography fontWeight="bold">
                Avaliação de Risco – LGPD ({reportData.risk_assessment.level})
              </Typography>
              <Typography variant="body2">
                {reportData.risk_assessment.description}
              </Typography>
            </Alert>

          </CardContent>
        </Box>
      )}
    </Container>
  );
};