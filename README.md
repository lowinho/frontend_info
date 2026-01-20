# Frontend – Plataforma de Classificação de Pedidos de Acesso à Informação (LGPD)

## 1. Visão Geral

Este repositório contém o **Frontend** da solução desenvolvida para o desafio proposto pela **Controladoria-Geral do Distrito Federal (CGDF)**. A aplicação web é responsável por permitir a **interação do usuário** com o sistema de classificação automática de pedidos de acesso à informação, com foco na **detecção de dados pessoais (LGPD)** e na apresentação de **relatórios claros e objetivos**.

O frontend consome uma API REST desenvolvida em backend (Flask), exibindo:

* Upload de arquivos e textos
* Lista de solicitações processadas
* Relatórios de processamento por UUID
* Indicadores de presença de dados pessoais

A interface foi construída com **padrões institucionais**, priorizando clareza, acessibilidade, organização visual e facilidade de uso.

---

## 2. Tecnologias Utilizadas

* **React + TypeScript** – Base da aplicação
* **Next.js (App Router)** – Estrutura e renderização
* **Material UI (MUI)** – Componentes visuais e padronização
* **Axios** – Comunicação com a API
* **date-fns** – Formatação de datas

---

## 3. Estrutura do Projeto

```text
src/
├── app/                 # Estrutura principal do Next.js (rotas e layout)
│   ├── layout.tsx       # Layout raiz (Header, Footer, ThemeProvider)
│   └── page.tsx         # Página inicial (Home)
│
├── components/
│   ├── atoms/           # Componentes básicos reutilizáveis
│   ├── molecules/      # Componentes compostos (ex: MessageCard)
│   └── templates/      # Templates de páginas (HomeTemplate)
│
├── services/
│   └── requestService  # Abstração das chamadas à API
│
├── types/               # Tipagens TypeScript (interfaces e modelos)
│
├── theme/               # Tema global do Material UI
│   └── index.ts
│
└── styles/              # Estilos globais (se aplicável)
```

---

## 4. Arquivos Importantes e Suas Funções

### `app/layout.tsx`

Define o layout global da aplicação:

* Aplica o `ThemeProvider`
* Reseta estilos com `CssBaseline`
* Renderiza `Header`, conteúdo principal e `Footer`
* Garante que o footer permaneça no final da página

---

### `theme/index.ts`

Centraliza o **tema visual institucional**, definindo:

* Paleta de cores
* Tipografia
* Estilos globais

Permite fácil manutenção e padronização visual em toda a aplicação.

---

### `services/requestService.ts`

Camada responsável pela **comunicação com a API**, abstraindo o uso do Axios.

Principais métodos:

* `uploadFile(file)` – Envia arquivos para processamento
* `getReport(processUuid)` – Busca relatório por UUID
* `getReports(limit, skip)` – Lista relatórios processados

Essa abordagem mantém o código desacoplado e organizado.

---

### `templates/HomeTemplate.tsx`

Template principal da página inicial:

* Gerencia estados de loading, erro e sucesso
* Exibe lista de solicitações processadas
* Utiliza o `MessageCard` para apresentação padronizada

---

### `molecules/MessageCard.tsx`

Componente visual responsável por exibir uma solicitação processada:

* Identificador da solicitação
* Data de processamento
* Texto formatado

Foi projetado para leitura clara e rápida, seguindo padrões institucionais.

---

## 5. Integração com a API

O frontend consome a API REST disponível em:

* `POST /api/v1/upload` – Upload de arquivos ou texto
* `GET /api/v1/reports?limit=50&skip=0` – Listagem de relatórios
* `GET /api/v1/reports/{process_uuid}` – Detalhe de um relatório

Toda a comunicação segue o padrão:

```ts
{
  success: boolean;
  message: string;
  data: any;
}
```

---

## 6. Experiência do Usuário (UX)

A interface foi pensada para:

* Usuários técnicos e não técnicos
* Clareza na visualização de resultados
* Feedback visual (loading, erro, sucesso)
* Organização e leitura institucional

O uso do Material UI garante consistência visual e acessibilidade.

---

## 7. Execução do Projeto

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:3000
```

---

## 8. Considerações Finais

Este frontend foi desenvolvido com foco em:

* Organização
* Clareza técnica
* Manutenibilidade
* Aderência ao contexto institucional da CGDF

Ele representa a camada de apresentação de uma solução completa voltada à **classificação automática de pedidos de acesso à informação**, respeitando os princípios da **Lei Geral de Proteção de Dados (LGPD)**.
