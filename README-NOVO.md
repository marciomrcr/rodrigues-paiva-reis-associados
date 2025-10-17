# Rodrigues Paiva Reis & Associados - Landing Page

![Next.js](https://img.shields.io/badge/Next.js-15.5.6-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css)

## 📋 Sobre o Projeto

Landing page moderna e responsiva para o escritório de advocacia **Rodrigues Paiva Reis & Associados**, especializado em Direito Previdenciário, Civil e Tributário. O projeto foi desenvolvido seguindo as melhores práticas de UX/UI, com foco em conversão e experiência do usuário.

## ⚖️ Áreas de Especialização

- **Direito Previdenciário** - com especialidade em Regularização Fundiária
- **Direito Civil** - Família, divórcio, alimentos, partilha de bens
- **Direito Tributário e Empresarial** - Planejamento fiscal e consultoria

## 🚀 Tecnologias Utilizadas

### Framework e Bibliotecas

- **Next.js 15.5.6** com App Router
- **React 19.1.0** com TypeScript
- **Tailwind CSS 4.x** para estilização
- **Shadcn/UI** para componentes

### Funcionalidades Implementadas

- ✅ Design responsivo (Mobile-first)
- ✅ Navegação suave entre seções
- ✅ Carrossel interativo no Hero
- ✅ Animações e transições elegantes
- ✅ CTAs para WhatsApp e telefone
- ✅ Dados centralizados em JSON
- ✅ SEO otimizado
- ✅ Tipografia clássica e institucional
- ✅ Paleta de cores profissional

## 🎨 Design System

### Cores

- **Azul-marinho**: `#0A2540` (Seriedade e confiança)
- **Dourado**: `#CBA135` (Elegância e sofisticação)
- **Cinza claro**: `#F5F5F5` (Neutralidade)
- **Branco**: `#FFFFFF` (Clareza)

### Tipografia

- **Títulos**: Playfair Display (Serif clássica)
- **Corpo**: Inter (Sans-serif moderna)

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout principal com SEO
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globais
├── components/
│   ├── Header.tsx          # Navegação com menu responsivo
│   ├── Hero.tsx            # Carrossel principal
│   ├── Sobre.tsx           # Seção sobre o escritório
│   ├── Servicos.tsx        # Áreas de atuação
│   ├── Team.tsx            # Equipe de advogados
│   ├── FluxoAtendimento.tsx # Processo de atendimento
│   ├── Depoimentos.tsx     # Testimoniais de clientes
│   ├── Contato.tsx         # Seção de contato
│   ├── Footer.tsx          # Rodapé institucional
│   └── ui/                 # Componentes UI (Shadcn)
└── data/
    ├── hero.json           # Dados do carrossel
    ├── sobre.json          # Informações sobre o escritório
    ├── servicos-*.json     # Dados dos serviços por área
    ├── team.json           # Informações da equipe
    ├── fluxo.json          # Processo de atendimento
    ├── depoimentos.json    # Testimoniais
    └── contato.json        # Informações de contato
```

## 🛠️ Instalação e Execução

### Pré-requisitos

- Node.js 18.x ou superior
- npm, yarn, pnpm ou bun

### Passos

1. **Clone o repositório**

   ```bash
   git clone [URL_DO_REPOSITORIO]
   cd rodrigues-paiva-reis-associados
   ```

2. **Instale as dependências**

   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Execute o servidor de desenvolvimento**

   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

4. **Abra no navegador**
   ```
   http://localhost:3000
   ```

## 📱 Seções da Landing Page

### 🎯 Hero Section

- Carrossel com 3 slides institucionais
- CTAs para agendamento de consulta
- Indicadores de confiança (anos de experiência, casos vencidos)

### 👥 Sobre Nós

- História e valores do escritório
- Destaques: Tradição, Ética, Atendimento Personalizado
- Missão e compromissos

### ⚖️ Serviços

- Cards detalhados para cada área de atuação
- Listas de serviços específicos
- Especialidades destacadas

### 👨‍💼 Equipe

- Perfis dos advogados: Davi Rodrigues, Jozélia Paiva, Carla Reis
- Especializações e experiências
- Estatísticas da equipe

### 🔄 Fluxo de Atendimento

- 4 etapas: Agendamento → Atendimento → Análise → Solução
- Processo visual e transparente
- Garantias de atendimento

### 💬 Depoimentos

- Carrossel com testimoniais de clientes
- Foco em confiança, sigilo e segurança jurídica
- Estatísticas de satisfação

### 📞 Contato

- CTAs diretos para WhatsApp, telefone e Instagram
- Informações do escritório
- Horários de funcionamento
- **Sem formulário** (conforme especificação)

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run start    # Servidor de produção
npm run lint     # Verificação de código
```

## 📈 SEO e Performance

- **Meta tags** otimizadas
- **Open Graph** configurado
- **Schema.org** para dados estruturados
- **Fonts** otimizadas com next/font
- **Scroll suave** entre seções
- **Loading states** e animações

## 📞 Contatos do Escritório

- **Telefone**: (91) 98175-3359
- **WhatsApp**: (91) 98092-4511
- **Instagram**: [@paivarodriguesereis](https://instagram.com/paivarodriguesereis)
- **Endereço**: Rua dos Advogados, 123 - Centro, Belém - PA

## 🎯 Conversão e UX

### Elementos de Conversão

- CTAs estrategicamente posicionados
- Botões de WhatsApp em destaque
- Prova social através de depoimentos
- Números de credibilidade (95% sucesso, 500+ clientes)

### Experiência do Usuário

- Design mobile-first
- Navegação intuitiva
- Carregamento otimizado
- Acessibilidade considerada

## 📝 Licença

Este projeto foi desenvolvido especificamente para **Rodrigues Paiva Reis & Associados** e contém informações proprietárias do escritório.

---

**Desenvolvido com ⚖️ por GitHub Copilot**

_Landing page profissional para escritório de advocacia, focada em resultados e conversão._
