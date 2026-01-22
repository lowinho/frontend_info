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
  created_at: string;

  file_info: FileInfo;

  processing_stats: ProcessingStats;

  pii_breakdown: PIIBreakdownItem[];

  lgpd_compliance: LGPDCompliance;

  risk_assessment: RiskAssessment;
}

export interface IUploadResponseData {
  message: string;
  process_uuid: string;
  success: boolean;
}


// Estrutura genérica da resposta da API Python
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface FileInfo {
  filename: string;
  file_type: string;
  total_records: number;
}

export interface LGPDCompliance {
  anonymization_applied: boolean;
  data_minimization: boolean;
  processing_date: string;
  retention_policy: string;
}

export interface PIIBreakdownItem {
  type: string;
  description: string;
  count: number;
  percentage: number;
}

export interface ProcessingStats {
  total_pii_detected: number;
  records_with_pii: number;
  records_without_pii: number;
  pii_rate_percentage: number;
  processing_time_seconds: number;
  records_per_second: number;
}

export interface RiskAssessment {
  level: 'MÍNIMO' | 'BAIXO' | 'MÉDIO' | 'ALTO' | 'CRÍTICO';
  description: string;
  recommendations: string[];
}


export interface UploadResultData {
  process_uuid: string
  created_at: string

  file_info: {
    filename: string
    file_type: string
    total_records: number
  }

  processing_stats: {
    total_pii_detected: number
    records_with_pii: number
    records_without_pii: number
    pii_rate_percentage: number
    processing_time_seconds: number
    records_per_second: number
  }

  pii_breakdown: {
    type: string
    description: string
    count: number
    percentage: number
  }[]

  lgpd_compliance: {
    anonymization_applied: boolean
    data_minimization: boolean
    processing_date: string
    retention_policy: string
  }
}
export interface ReportsListResponse {
  data: UploadResultData[]
  pagination: {
    total: number
    limit: number
    skip: number
  }
  success: boolean
}

export interface UploadResponseData {
  data: UploadResultData[]
  pagination: {
    total: number
    limit: number
    skip: number
  }
}



