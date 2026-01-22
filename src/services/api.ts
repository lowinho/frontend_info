import axios from 'axios';
import { AccessRequest, ApiResponse, IUploadResponseData, ReportsListResponse, UploadResponseData, UploadResultData } from '../types';

// API Python Flask
const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
});

export const requestService = {
  /**
   * GET /requests
   * Retorna a lista de mensagens para a Home.
   */
  getAll: async (): Promise<AccessRequest[]> => {
    try {
      const response = await api.get('/requests');
      // O Python retorna: { success: true, data: { requests: [], total: ... } }
      if (response.data?.success && response.data?.data?.requests) {
        return response.data.data.requests;
      }
      return [];
    } catch (error) {
      console.error("Erro API getAll:", error);
      throw error;
    }
  },

  /**
   * POST /upload
   * Envia arquivo ou Blob de texto para processamento.
   */
  uploadFile: async (file: File): Promise<IUploadResponseData> => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await api.post<IUploadResponseData>('/upload', formData)
    return response.data
  },

  getReport: async (processUuid: string): Promise<ApiResponse<UploadResultData>> => {
    const response = await api.get<ApiResponse<UploadResultData>>(`/reports/${processUuid}`)
    return response.data
  },

  getReports: async (
    limit = 50,
    skip = 0
  ): Promise<ReportsListResponse> => {
    const response = await api.get<ReportsListResponse>(
      `/reports?limit=${limit}&skip=${skip}`
    )

    return response.data
  }

};