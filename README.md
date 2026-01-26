# Frontend: Classificador de Pedidos de Acesso à Informação (CGDF)

Este repositório contém a interface web da solução desenvolvida para o hackathon da Controladoria-Geral do Distrito Federal (CGDF). A aplicação permite a identificação automatizada de dados pessoais (dados sintéticos) em pedidos de informação, auxiliando na classificação de documentos como públicos ou restritos, em conformidade com a LGPD.

## 🛠️ 1. Instruções de Instalação e Dependências

### 1.1 Pré-requisitos
Esta aplicação frontend foi desenvolvida com React + Next.js, utilizando Material UI (MUI) para a interface e TypeScript para tipagem estática, garantindo maior segurança e padronização do código.

Antes de iniciar, certifique-se de que os seguintes softwares estejam instalados no ambiente:

 * **Node.js** versão 18.x ou superior

 * **npm** versão 9.x ou superior (ou yarn/pnpm, se preferir)

 * **Navegador web moderno** (Google Chrome, Firefox, Edge)

Recomenda-se o uso do Node.js LTS para maior estabilidade.

### 1.2 Tecnologias e Dependências Principais

As principais tecnologias utilizadas no frontend são:

 * **Next.js 14+** – Framework React para aplicações web modernas

 * **React 18+**

 * **TypeScript**

 * **Material UI (MUI)** – Componentes visuais e layout responsivo

 * **Axios** – Comunicação com a API backend

 * **date-fns** – Manipulação e formatação de datas

### 1.3 Gerenciamento de Pacotes

O projeto utiliza o npm como gerenciador de dependências, com todas as bibliotecas declaradas no arquivo:
```bash
    package.json
```

### 1.4 Instalação do Projeto

Siga os passos abaixo para instalar e executar o frontend localmente:
```bash
# Clonar o repositório
git clone git@github.com:lowinho/frontend_info.git

# Acessar o diretório do projeto
cd frontend_info

# Instalar as dependências
npm install

# Executar a aplicação em ambiente de desenvolvimento
npm run dev
```
Após a execução, a aplicação estará disponível em:
**http://localhost:3000**


### **<span style="color:red">AVISO**
### Para correto funcionamento e visualização de dados por esse frontend é preciso ter a API funcionando, as instruções para a mesma estão localizadas no link abaixo

**[CLIQUE AQUI PARA REPOSITÓRIO DA API](https://github.com/lowinho/backend_info)**