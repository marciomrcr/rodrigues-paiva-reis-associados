## 🧠 PROMPT COMPLETO

**Título do projeto:**
Landing Page One Page — Rodrigues Paiva Reis & Associados

---

### 🎯 Objetivo

Crie uma **landing page One Page** moderna, **mobile-first**, com **alto potencial de conversão**, para o escritório de advocacia **Rodrigues Paiva Reis & Associados**, seguindo um estilo **clássico, elegante e institucional**, adequado ao ramo jurídico.

---

### 🧱 Stack e padrões

- **Next.js 15** (App Router, TypeScript, layout componentizado)
- **Tailwind CSS** (estilo clássico e sóbrio — tons de azul-marinho, cinza e branco)
- **Shadcn UI** (componentes como Cards, Tabs, Buttons e Carrossel)
- **Arquitetura limpa e reusável**
- **Dados centralizados em repositórios JSON**:

  - `hero.json`
  - `sobre.json`
  - `servicos-previdenciario.json`
  - `servicos-civil.json`
  - `servicos-tributario.json`
  - `team.json`
  - `fluxo.json`
  - `depoimentos.json`
  - `contato.json`

Os dados serão importados em cada componente para renderização dinâmica.

---

### 🧩 Estrutura da página (One Page)

1. **Hero (Carrossel Responsivo)**

   - Formato: carrossel com **imagens institucionais**, **títulos** e **descrições curtas**.
   - Desktop: texto à esquerda e imagem à direita.
   - Mobile: empilhamento vertical (imagem acima, texto abaixo).
   - Mensagem de confiança e autoridade jurídica.
   - CTA: “Agende sua consulta” (rolando para seção de contato).

2. **Sobre Nós**

   - Breve texto sobre o escritório.
   - Destaque: tradição, ética, descrição e atendimento personalizado.
   - Fundo claro e tipografia clássica.

3. **Áreas de Atuação**

   - **Previdenciária** (com especialidade em **Regularização Fundiária**)
   - **Civil** (Família, divórcio, alimentos, partilha de bens, guarda de filhos, associações)
   - **Tributária e Empresarial**
   - Cada área deve ter um **card** com ícone, título e lista dos principais serviços.
   - Os serviços de cada área virão de JSONs separados.

4. **Team (Equipe)**

   - Cards com foto, nome e cargo:

     - Davi Rodrigues — Advogado
     - Jozélia Paiva — Advogada
     - Carla Reis — Advogada

   - Layout responsivo e elegante.

5. **Fluxo de Atendimento**

   - Mostre visualmente as etapas do atendimento:

     1. Agendamento com hora marcada
     2. Atendimento personalizado
     3. Análise do caso
     4. Solução e acompanhamento

   - Use **imagens ilustrativas ou ícones** com legendas curtas.

6. **Depoimentos**

   - Seção com 3 a 5 depoimentos de clientes.
   - Layout em carrossel.
   - Destaque para palavras como **confiança, sigilo e segurança jurídica**.

7. **Contato (CTA)**

   - Sem formulário.
   - Destaque para os canais de atendimento:

     - 📞 (91) 98175-359
     - 📱 (91) 98092-4511
     - 📷 Instagram: [@paivarodriguesereis](https://instagram.com/paivarodriguesereis)

   - Frase de destaque:
     **“Atendimento com total descrição, privacidade e segurança jurídica.”**

8. **Footer**

   - Logo do escritório
   - Direitos autorais
   - Links âncora do menu
   - Cores escuras e fonte institucional

---

### 🧾 Observações

- **Sem formulário de contato** — apenas CTAs para WhatsApp, telefone e Instagram.
- Todo o conteúdo textual e imagens deverão ser **centralizados nos repositórios JSON**.
- A navegação do menu deve rolar suavemente até cada seção.
- O design deve refletir **autoridade, confiança e discrição**.

---

### 💾 Estrutura sugerida de pastas

```
src/
 ├── app/
 │   ├── page.tsx
 │   ├── layout.tsx
 │   └── globals.css
 ├── components/
 │   ├── Hero.tsx
 │   ├── Sobre.tsx
 │   ├── Servicos.tsx
 │   ├── Team.tsx
 │   ├── FluxoAtendimento.tsx
 │   ├── Depoimentos.tsx
 │   ├── Contato.tsx
 │   └── Footer.tsx
 ├── data/
 │   ├── hero.json
 │   ├── sobre.json
 │   ├── servicos-previdenciario.json
 │   ├── servicos-civil.json
 │   ├── servicos-tributario.json
 │   ├── team.json
 │   ├── fluxo.json
 │   ├── depoimentos.json
 │   └── contato.json
 └── styles/
     └── theme.css
```

---

### 🖋️ Tom de comunicação

- Linguagem formal, clara e profissional.
- Foco em **confiança, ética e segurança jurídica**.
- Frases curtas e objetivas.

---

### 🎨 Paleta sugerida

- **Azul-marinho (#0A2540)** — seriedade
- **Cinza claro (#F5F5F5)** — neutralidade
- **Branco (#FFFFFF)** — clareza e sofisticação
- **Dourado suave (#CBA135)** — elegância

---

### 🧭 Meta description sugerida

> “Rodrigues Paiva Reis & Associados — Escritório de advocacia especializado em Direito Previdenciário, Civil e Tributário. Atendimento personalizado com total descrição, privacidade e segurança jurídica.”
