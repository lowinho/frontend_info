// src/types/index.ts

// Para a Home (Lista de mensagens)
export interface AccessRequest {
  id: number;
  mask_text?: string;
  text_formatted: string;
  proccess_date: string;
}

// Para o Relatório (Estatísticas de PII)
export interface PIIStats {
  [key: string]: number; // Ex: { "CPF": 5, "EMAIL": 2 }
}

// O objeto 'data' retornado pelo Python no /upload
export interface UploadResultData {
  process_uuid: string;
  filename: string;
  total_records: number;
  records_anonymized: number;
  pii_detected: PIIStats;
  processing_time_seconds: number;
}

// Estrutura genérica da resposta da API Python
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}