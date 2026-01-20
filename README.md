# 📚 Documentação - Fluxo de Upload e Consulta de Relatórios

## 🔄 Fluxo Principal de Processamento

### Visão Geral
O sistema funciona em duas etapas principais:
1. **Upload do arquivo** → Retorna um `process_uuid`
2. **Consulta do relatório** → Usa o `process_uuid` para buscar detalhes

---

## 📤 1. Upload de Arquivo

### Endpoint
```
POST /api/v1/upload
```

### Descrição
Endpoint responsável por receber arquivos (CSV, TXT, XLSX, XLS) e processá-los para detecção e anonimização de PII (Personal Identifiable Information).

### Request
**Content-Type:** `multipart/form-data`

**Body:**
```
file: <arquivo> (CSV, TXT, XLSX ou XLS)
```

### Response - Sucesso (200)
```json
{
  "success": true,
  "message": "Arquivo processado com sucesso",
  "data": {
    "process_uuid": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "filename": "dados_clientes.csv",
    "total_records": 150,
    "records_anonymized": 120,
    "pii_detected": {
      "CPF": 85,
      "EMAIL": 90,
      "PHONE": 75,
      "NAME": 110
    },
    "processing_time_seconds": 3.45
  }
}
```

### Response - Erro (400)
```json
{
  "success": false,
  "error": "Validation Error",
  "message": "Nenhum arquivo foi enviado"
}
```

### Campos Importantes da Resposta

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `process_uuid` | string | **UUID único do processamento** - Use para consultar o relatório |
| `filename` | string | Nome do arquivo processado |
| `total_records` | integer | Total de registros encontrados no arquivo |
| `records_anonymized` | integer | Número de registros que continham PII |
| `pii_detected` | object | Tipos de PII detectados e suas quantidades |
| `processing_time_seconds` | float | Tempo de processamento em segundos |

---

## 📊 2. Consulta de Relatório

### Endpoint
```
GET /api/v1/reports/:process_uuid
```

### Descrição
Retorna o relatório completo de um processamento específico usando o `process_uuid` obtido no upload.

### Parâmetros de URL

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `process_uuid` | string | ✅ Sim | UUID retornado no upload |

### Request - Exemplo
```
GET /api/v1/reports/a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

### Response - Sucesso (200)
```json
{
  "success": true,
  "data": {
    "process_uuid": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "filename": "dados_clientes.csv",
    "file_type": "csv",
    "total_records": 150,
    "records_with_pii": 120,
    "records_without_pii": 30,
    "pii_statistics": {
      "CPF": 85,
      "EMAIL": 90,
      "PHONE": 75,
      "NAME": 110
    },
    "processing_details": {
      "start_time": "2026-01-20T10:30:00.000Z",
      "end_time": "2026-01-20T10:30:03.450Z",
      "duration_seconds": 3.45
    },
    "summary": {
      "anonymization_rate": "80%",
      "most_common_pii": "NAME",
      "status": "completed"
    },
    "created_at": "2026-01-20T10:30:03.450Z"
  }
}
```

### Response - Erro (404)
```json
{
  "success": false,
  "message": "Relatório não encontrado"
}
```

---

## 🔄 Fluxo Completo (Frontend)

### Passo a Passo

```javascript
// ========================================
// PASSO 1: Upload do Arquivo
// ========================================
const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('http://localhost:5000/api/v1/upload', {
    method: 'POST',
    body: formData
  });
  
  const result = await response.json();
  
  if (result.success) {
    // Armazenar o process_uuid
    const processUuid = result.data.process_uuid;
    
    console.log('✅ Upload concluído!');
    console.log('📋 UUID:', processUuid);
    console.log('📊 Registros processados:', result.data.total_records);
    
    // ========================================
    // PASSO 2: Buscar Relatório Detalhado
    // ========================================
    return fetchReport(processUuid);
  }
};

// ========================================
// Função para Buscar Relatório
// ========================================
const fetchReport = async (processUuid) => {
  const response = await fetch(
    `http://localhost:5000/api/v1/reports/${processUuid}`
  );
  
  const report = await response.json();
  
  if (report.success) {
    console.log('📊 Relatório completo:', report.data);
    
    // Exibir dados no frontend
    displayReport(report.data);
  }
};

// ========================================
// Exibir no Frontend
// ========================================
const displayReport = (reportData) => {
  // Exemplo de exibição
  document.getElementById('filename').textContent = reportData.filename;
  document.getElementById('total-records').textContent = reportData.total_records;
  document.getElementById('anonymized').textContent = reportData.records_with_pii;
  
  // Gráfico de PII detectados
  renderPieChart(reportData.pii_statistics);
};
```

---

## 📋 Exemplo Completo - React

```jsx
import React, { useState } from 'react';
import axios from 'axios';

const FileUploadComponent = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    setLoading(true);
    
    try {
      // ========================================
      // 1. Upload do arquivo
      // ========================================
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadResponse = await axios.post(
        'http://localhost:5000/api/v1/upload',
        formData
      );
      
      const processUuid = uploadResponse.data.data.process_uuid;
      
      console.log('✅ Arquivo processado:', processUuid);
      
      // ========================================
      // 2. Buscar relatório detalhado
      // ========================================
      const reportResponse = await axios.get(
        `http://localhost:5000/api/v1/reports/${processUuid}`
      );
      
      setReport(reportResponse.data.data);
      
    } catch (error) {
      console.error('❌ Erro:', error);
      alert('Erro ao processar arquivo');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      <h2>Upload de Arquivo LGPD</h2>
      
      <input 
        type="file" 
        onChange={handleFileUpload}
        accept=".csv,.txt,.xlsx,.xls"
        disabled={loading}
      />
      
      {loading && <p>⏳ Processando...</p>}
      
      {report && (
        <div className="report">
          <h3>📊 Relatório de Processamento</h3>
          <p><strong>Arquivo:</strong> {report.filename}</p>
          <p><strong>Total de Registros:</strong> {report.total_records}</p>
          <p><strong>Registros Anonimizados:</strong> {report.records_with_pii}</p>
          
          <h4>PII Detectados:</h4>
          <ul>
            {Object.entries(report.pii_statistics).map(([type, count]) => (
              <li key={type}>{type}: {count}</li>
            ))}
          </ul>
          
          <p><strong>Tempo de Processamento:</strong> {report.processing_details.duration_seconds}s</p>
        </div>
      )}
    </div>
  );
};

export default FileUploadComponent;
```

---

## 🔗 Rotas Relacionadas

### Listar Todos os Relatórios
```
GET /api/v1/reports?limit=50&skip=0
```
Retorna lista paginada de todos os relatórios processados.

### Obter Registros Processados
```
GET /api/v1/records/:process_uuid?limit=100&skip=0
```
Retorna os registros individuais anonimizados de um processamento.

### Buscar Requisições
```
GET /api/v1/requests/search?q=texto&limit=50
```
Busca em todos os textos processados.

---

## 📝 Notas Importantes

### ⚠️ Sobre o process_uuid
- É gerado automaticamente no momento do upload
- É **único** para cada processamento
- **Salve este UUID** se precisar consultar o relatório depois
- Não é possível recuperar o UUID se perdido (consulte `/api/v1/reports` para listar todos)

### 🔐 Tipos de PII Detectados
A API detecta automaticamente:
- **CPF**: Cadastro de Pessoa Física
- **CNPJ**: Cadastro Nacional de Pessoa Jurídica
- **EMAIL**: Endereços de e-mail
- **PHONE**: Números de telefone (celular e fixo)
- **NAME**: Nomes próprios (quando configurado)
- **ADDRESS**: Endereços completos

### 💾 Persistência de Dados
- Relatórios são salvos no MongoDB
- Registros anonimizados ficam disponíveis indefinidamente
- Use o `process_uuid` para acessar dados históricos

### ⏱️ Tempo de Processamento
- Varia conforme tamanho do arquivo
- Arquivos pequenos (<1000 registros): ~2-5 segundos
- Arquivos médios (1000-10000): ~10-30 segundos
- Arquivos grandes (>10000): pode levar minutos

---

## 🐛 Troubleshooting

### Erro: "Relatório não encontrado"
**Causa:** O `process_uuid` está incorreto ou o relatório foi deletado.

**Solução:** Verifique se o UUID está correto. Liste todos os relatórios com `GET /api/v1/reports`.

### Erro: "Nenhum arquivo foi enviado"
**Causa:** O campo `file` não está presente no FormData.

**Solução:** Certifique-se de usar `formData.append('file', arquivo)`.

### Erro 500: "Internal Server Error"
**Causa:** Problema no processamento do arquivo (formato inválido, encoding incorreto).

**Solução:** Verifique se o arquivo está no formato correto (CSV, TXT, XLSX, XLS) e com encoding UTF-8.

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique os logs da API
2. Consulte a collection do Postman
3. Entre em contato com a equipe de desenvolvimento

---

**Versão:** 1.0.0  
**Última atualização:** Janeiro 2026  
**Autor:** Sistema de Proteção LGPD