import axios from 'axios';
import { AccessRequest, ApiResponse, IUploadResponseData, ReportsListResponse, UploadResponseData, UploadResultData } from '../types';

/**
 * Instância base do Axios configurada para a API Flask.
 * O baseURL aponta para a versão v1 da API para garantir versionamento.
 */
const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
});

export const requestService = {
  /**
   * Busca todos os relatórios de pedidos de acesso à informação.
   * Lógica: Filtra a estrutura de resposta do backend para extrair apenas 
   * a lista de pedidos, tratando possíveis erros de resposta vazia.
   */
  getAll: async (): Promise<AccessRequest[]> => {
    try {
      const response = await api.get('/requests');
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
   * Realiza o envio de arquivos para detecção de dados pessoais.
   * Lógica: Utiliza FormData para suporte a envio de arquivos binários (multipart/form-data).
   * @param file Arquivo ou Blob contendo o texto do pedido da CGDF.
   */
  uploadFile: async (file: File): Promise<IUploadResponseData> => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await api.post<IUploadResponseData>('/upload', formData)
    return response.data
  },

  /**
   * Recupera o relatório detalhado de um processamento via UUID.
   * Utilizado para exibir a classificação de privacidade após a análise do modelo.
   */
  getReport: async (processUuid: string): Promise<ApiResponse<UploadResultData>> => {
    const response = await api.get<ApiResponse<UploadResultData>>(`/reports/${processUuid}`)
    return response.data
  },

  /**
   * Lista os relatórios processados com suporte a paginação.
   * @param limit Quantidade de registros por busca (Default: 50).
   * @param skip Quantidade de registros a pular (Offset).
   */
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