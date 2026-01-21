import { useEffect, useState } from 'react'
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material'

import { MessageCard } from '../molecules/MessageCard'
import { UploadResultData } from '@/src/types'
import { requestService } from '@/src/services/api'

export const HomeTemplate = () => {
  const [reports, setReports] = useState<UploadResultData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await requestService.getReports(50, 0)
        console.log('response', response)

        if (!response.success) {
          setError('Erro ao carregar relatórios.')
          return
        }

        setReports(response.data)
        // se precisar:
        // setPagination(response.data.pagination)

      } catch {
        setError('Erro de comunicação com a API.')
      } finally {
        setLoading(false)
      }
    }
    fetchReports()
  }, [])

  return (
    <Container component="main" maxWidth="lg" sx={{ mt: 6, mb: 8 }}>

      {/* ===== CABEÇALHO ===== */}
      <Box mb={4}>
        <Typography
          variant="h4"
          fontWeight={700}
          color="primary.dark"
          gutterBottom
        >
          Painel de Análise de Pedidos de Acesso à Informação
        </Typography>

        <Typography variant="body1" color="text.secondary">
          Conjunto amostral de pedidos públicos analisados automaticamente
          para identificação de dados pessoais, conforme LGPD e diretrizes
          da CGDF.
        </Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      {/* ===== LOADING ===== */}
      {loading && (
        <Box
          mt={8}
          display="flex"
          flexDirection="column"
          alignItems="center"
          gap={2}
        >
          <CircularProgress />
          <Typography variant="body2" color="text.secondary">
            Carregando relatórios de análise...
          </Typography>
        </Box>
      )}

      {/* ===== ERRO ===== */}
      {!loading && error && (
        <Alert severity="error">{error}</Alert>
      )}

      {/* ===== LISTA ===== */}
      {!loading && !error && (
        <Box display="flex" flexDirection="column" gap={3}>
          {reports.map((report) => (
            <MessageCard
              key={report.process_uuid}
              data={report}
            />
          ))}

          {reports.length === 0 && (
            <Box
              mt={6}
              display="flex"
              flexDirection="column"
              alignItems="center"
            >
              <Typography variant="body1" fontWeight={500}>
                Nenhum relatório disponível
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Os relatórios aparecerão automaticamente após o processamento.
              </Typography>
            </Box>
          )}
        </Box>
      )}
    </Container>
  )
}
