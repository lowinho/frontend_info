# Frontend: Classificador de Pedidos de Acesso à Informação (CGDF)

Este repositório contém a interface web da solução desenvolvida para o hackathon da Controladoria-Geral do Distrito Federal (CGDF). A aplicação permite a identificação automatizada de dados pessoais (dados sintéticos) em pedidos de informação, auxiliando na classificação de documentos como públicos ou restritos, em conformidade com a LGPD.

## 🛠️ 1. Instruções de Instalação e Dependências

### Pré-requisitos
Para executar este projeto, você precisará ter instalado:
* **Node.js**: Versão 20.x ou superior (LTS recomendada).
* **Gerenciador de Pacotes**: npm (nativo do Node) ou Yarn.
* **Navegador**: Chrome, Firefox ou Edge atualizados.

### Configuração do Ambiente e Instalação Automatizada
O projeto utiliza um arquivo `package.json` para gerenciar todas as bibliotecas necessárias. Siga a sequência de comandos abaixo:

1.  **Clonar o Repositório:**
    ```bash
    git clone git@github.com:lowinho/frontend_info.git
    cd frontend_info
    ```

2.  **Instalação de Dependências:**
    Execute o comando abaixo no terminal para instalar todas as bibliotecas (incluindo Next.js 16, MUI, Axios e Tailwind):
    ```bash
    npm install
    ```

---

## 🚀 2. Instruções de Execução

### Comandos de Inicialização
Para rodar a aplicação em ambiente de desenvolvimento local:
```bash
npm run dev
```

A aplicação estará disponível em: http://localhost:3000

## 🛡️ 3. Tecnologias Utilizadas
A solução foi construída utilizando tecnologias modernas para garantir performance, acessibilidade e uma experiência de usuário fluida:

* **Next.js 16 (React 19)**: Framework principal para roteamento (App Router) e renderização otimizada.

* **TypeScript**: Linguagem base para garantir segurança de tipos e evitar erros em tempo de execução.

* **Material UI (MUI) & Emotion**: Biblioteca de componentes para uma interface profissional e consistente, seguindo padrões de acessibilidade.

* **Tailwind CSS**: Framework utilitário para estilização rápida e responsiva.

* **Axios**: Cliente HTTP para comunicação robusta com a API de classificação.

* **Date-fns**: Manipulação de datas e prazos de forma leve e precisa.