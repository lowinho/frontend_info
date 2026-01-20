import axios from 'axios';
import { AccessRequest, ApiResponse, UploadResultData } from '../types';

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
  uploadFile: async (file: File): Promise<ApiResponse<UploadResultData>> => {
    const formData = new FormData();
    formData.append('file', file); // Chave deve ser 'file' para o Flask request.files['file']

    const response = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    
    return response.data; // Retorna { success: true, data: { ...stats } }
  }
};