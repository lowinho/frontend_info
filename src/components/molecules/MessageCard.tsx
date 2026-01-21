import { UploadResultData } from '@/src/types'
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
} from '@mui/material'
import { format } from 'date-fns'
import Metric from '../atoms/Metric'

interface MessageCardProps {
  data: UploadResultData
}

const riskColorMap: Record<
  UploadResultData['risk_assessment']['level'],
  'success' | 'warning' | 'error' | 'info'
> = {
  'MÍNIMO': 'success',
  'BAIXO': 'info',
  'MÉDIO': 'warning',
  'ALTO': 'error',
  'CRÍTICO': 'error',
}

export const MessageCard = ({ data }: MessageCardProps) => {
  const formattedDate = format(
    new Date(data.created_at),
    'dd/MM/yyyy HH:mm'
  )

  const riskColor = riskColorMap[data.risk_assessment.level]

  return (
    <Card
      sx={{
        borderLeft: `6px solid`,
        borderColor:
          riskColor === 'error'
            ? 'error.main'
            : riskColor === 'warning'
              ? 'warning.main'
              : 'success.main',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* ===== CABEÇALHO ===== */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
          mb={2}
        >
          <Box>
            <Typography
              variant="h6"
              fontWeight={700}
              noWrap
              title={data.file_info.filename}
            >
              {data.file_info.filename}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Processado em {formattedDate}
            </Typography>
          </Box>

          <Chip
            label={`Risco ${data.risk_assessment.level}`}
            color={riskColor}
            sx={{ fontWeight: 700 }}
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* ===== MÉTRICAS ===== */}
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: '1fr',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
          gap={2}
          mb={2}
        >
          <Metric
            label="Tipo de Arquivo"
            value={data.file_info.file_type.toUpperCase()}
          />

          <Metric
            label="Total de Pedidos Analisados"
            value={data.file_info.total_records}
          />

          <Metric
            label="Pedidos sem Dados Públicos"
            value={data.processing_stats.records_without_pii}
          />

          <Metric
            label="Pedidos com Dados Públicos"
            value={data.processing_stats.records_with_pii}
            highlight={data.processing_stats.records_with_pii > 0}
          />

          <Metric
            label="Dados Sensíveis Detectados"
            value={data.processing_stats.total_pii_detected}
          />
        </Box>



        {/* ===== PII DETECTADO ===== */}
        {data.pii_breakdown.length > 0 ? (
          <Box display="flex" flexWrap="wrap" gap={1}>
            {data.pii_breakdown.map((pii) => (
              <Chip
                key={pii.type}
                label={`${pii.description} (${pii.count})`}
                color="error"
                size="small"
              />
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="success.main" fontWeight={600}>
            ✔ Nenhum dado pessoal identificado
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
