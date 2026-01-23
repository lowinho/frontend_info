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
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { UploadResultData } from '@/src/types';
import { requestService } from '@/src/services/api';
import { Close } from '@mui/icons-material';
import Metric from '../atoms/Metric';

/**
 * Template de Upload e Análise:
 * Centraliza a lógica de captura de dados (Arquivo ou Texto) e a 
 * apresentação do Relatório de Sensibilidade (LGPD).
 */
export const UploadTemplate = () => {
  const [file, setFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reportData, setReportData] = useState<UploadResultData | null>(null);

  // Lógica de Bloqueio: Impede o envio simultâneo de texto e arquivo para evitar ambiguidade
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

  /**
     * Processamento Unificado (Lógica Chave):
     * 1. Realiza o upload do arquivo (ou blob de texto) para processamento em segundo plano.
     * 2. Com o UUID retornado, busca o relatório detalhado de análise de PII (Informações Pessoais).
     * 3. Mapeia a resposta para o componente de visualização de métricas.
     */
  const processUpload = async (fileToSend: File) => {
    setLoading(true)
    setError('')
    setReportData(null)

    try {
      // Passo 1: Upload para o modelo de identificação
      const uploadResponse = await requestService.uploadFile(fileToSend)

      if (!uploadResponse.success) {
        setError(uploadResponse.message || 'Erro ao processar arquivo.')
        return
      }
      // Passo 2: Busca do relatório processado pela IA através do UUID
      const processUuid = uploadResponse.process_uuid
      const reportResponse = await requestService.getReport(processUuid)

      if (!reportResponse.success) {
        setError(reportResponse.message || 'Erro ao buscar relatório.')
        return
      }
      // Sucesso: popula os estados para renderizar os resultados
      setReportData(reportResponse.data)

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

  /**
   * Validação de Extensões (Segurança e Escopo):
   * Garante que apenas formatos suportados pelo modelo (CSV, TXT, Excel) sejam enviados.
   */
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
      e.target.value = ''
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
        Enviar Pedidos para Análise
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
          alignItems: 'stretch',
        }}
      >
        {/* --- CARD ARQUIVO (Atualizado para Excel) --- */}
        <Box>
          <Card sx={{ height: '100%', borderTop: '4px solid #1351B4' }}>
            {isFileLocked && (
              <Alert severity="info" sx={{ mt: 2 }}>
                Limpe o texto para habilitar o envio de arquivo.
              </Alert>
            )}
            <CardContent
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}>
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
                sx={{ mt: 'auto' }}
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
            <CardContent
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <SendIcon color="secondary" fontSize="large" />
                <Typography variant="h6" fontWeight="bold">Texto Direto</Typography>
              </Box>
              <TextField
                multiline
                rows={5}
                fullWidth
                placeholder="Cole o texto aqui..."
                variant="outlined"
                value={textInput}
                disabled={isTextLocked}
                sx={{ marginBottom: 1 }}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <Button
                variant="contained"
                color="secondary"
                fullWidth
                sx={{ mt: 'auto', color: 'black' }}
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
        <Box mt={6} component={Card} sx={{ borderLeft: '6px solid #0B5ED7', boxShadow: 3 }}>
          <CardContent sx={{ p: 4 }}>

            {/* ===== CABEÇALHO INSTITUCIONAL ===== */}
            <Box display="flex" alignItems="center" gap={2} mb={3}>
              <CheckCircleIcon color="primary" sx={{ fontSize: 42 }} />
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  Relatório de Classificação de Pedido (LGPD)
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Processo de Análise Automatizada – ID {reportData.process_uuid}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Arquivo analisado: {reportData.file_info.filename} ({reportData.file_info.file_type.toUpperCase()})
                </Typography>
              </Box>
            </Box>

            {/* ===== DECISÃO ===== */}
            <Alert
              severity={reportData.processing_stats.total_pii_detected > 0 ? 'error' : 'success'}
              sx={{ mb: 4 }}
            >
              <Typography fontWeight="bold">
                {reportData.processing_stats.total_pii_detected > 0
                  ? 'CLASSIFICAÇÃO: PEDIDO NÃO PÚBLICO'
                  : 'CLASSIFICAÇÃO: PEDIDO PÚBLICO'}
              </Typography>
              <Typography variant="body2">
                {reportData.processing_stats.total_pii_detected > 0
                  ? 'Foram identificadas informações pessoais ou dados sensíveis no conteúdo do pedido. Conforme os critérios da CGDF e da Lei Geral de Proteção de Dados (LGPD), pedidos com esse perfil não devem ser classificados como públicos.'
                  : 'Não foram identificadas informações pessoais ou dados sensíveis. O pedido está apto à classificação como público.'}
              </Typography>
            </Alert>

            <Divider sx={{ mb: 4 }} />

            {/* ===== MÉTRICAS ===== */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>

              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  INDICADORES DO PROCESSAMENTO
                </Typography>

                <Stack spacing={2}>
                  <Metric label="Número de pedidos analisados" value={reportData.file_info.total_records} />
                  <Metric
                    label="Pedidos com dados sensíveis"
                    value={reportData.processing_stats.records_with_pii}
                    highlight
                  />
                  <Metric
                    label="Pedidos sem dados sensíveis"
                    value={reportData.processing_stats.records_without_pii}
                  />
                  <Metric
                    label="Taxa de incidência de dados pessoais"
                    value={`${reportData.processing_stats.pii_rate_percentage.toFixed(1)}%`}
                  />
                  <Metric
                    label="Tempo total de processamento"
                    value={`${reportData.processing_stats.processing_time_seconds}s`}
                  />
                </Stack>
              </Box>

              {/* ===== CRITÉRIOS ===== */}
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  DADOS SENSÍVEIS IDENTIFICADOS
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
                      label={`${item.description} — ${item.count}`}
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
                        Nenhum dado sensível identificado no pedido.
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>

            {/* ===== RISCO ===== */}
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

            {/* ===== NOTA DO DESAFIO ===== */}
            <Box mt={4} color="text.secondary">
              <Typography variant="caption">
                Nota: Os dados utilizados nesta análise são fictícios e foram criados exclusivamente para fins de teste,
                conforme previsto no escopo do desafio. Nenhum dado pessoal real é processado ou armazenado.
              </Typography>
            </Box>

          </CardContent>
        </Box>
      )}
    </Container>
  );
};