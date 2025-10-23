# TechBlog - Blog de Tecnologia

Um blog moderno e sóbrio desenvolvido em React, focado em conteúdo de tecnologia com design profissional e responsivo.

## 🚀 Características

- **Design Moderno e Sóbrio**: Interface limpa e profissional adequada para um blog de tecnologia
- **Modo Escuro/Claro**: Toggle entre temas claro e escuro
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Componentes Reutilizáveis**: Arquitetura modular com componentes bem estruturados
- **Performance Otimizada**: Construído com Vite para carregamento rápido
- **Acessibilidade**: Seguindo boas práticas de acessibilidade web
- **Roteamento Completo**: Navegação entre páginas com React Router
- **Páginas Funcionais**: Home, Artigos, Categorias e Sobre

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool moderna e rápida
- **React Router DOM** - Roteamento para aplicações React
- **Tailwind CSS** - Framework CSS utilitário
- **Shadcn/UI** - Componentes de interface elegantes
- **Lucide React** - Ícones modernos e consistentes
- **Framer Motion** - Animações suaves (pré-instalado)

## 📦 Estrutura do Projeto

```
tech-blog/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes UI do shadcn
│   │   ├── Header.jsx       # Cabeçalho com navegação
│   │   ├── ArticleCard.jsx  # Card de artigo
│   │   └── Footer.jsx       # Rodapé
│   ├── pages/
│   │   ├── HomePage.jsx     # Página inicial
│   │   ├── ArticlePage.jsx  # Página de artigo individual
│   │   ├── CategoriesPage.jsx # Página de categorias
│   │   └── AboutPage.jsx    # Página sobre
│   ├── assets/              # Imagens e recursos estáticos
│   ├── App.jsx              # Componente principal com roteamento
│   ├── App.css              # Estilos globais
│   └── main.jsx             # Ponto de entrada
├── public/                  # Arquivos públicos
└── package.json             # Dependências e scripts
```

## 🎨 Funcionalidades

### Navegação
- **Header Responsivo**: Logo, navegação, busca, toggle dark mode
- **Roteamento**: Navegação fluida entre páginas
- **Links Ativos**: Indicação visual da página atual
- **Menu Mobile**: Menu colapsável para dispositivos móveis

### Página Inicial (/)
- Hero section com título impactante
- Artigo em destaque
- Grid de categorias com ícones
- Lista de artigos recentes
- Seção de newsletter
- Footer completo com links e redes sociais

### Página de Artigo (/artigo/:id)
- Layout completo de artigo com breadcrumbs
- Informações do autor e metadados
- Conteúdo expandido com seções
- Botões de ação (salvar, compartilhar, curtir)
- Artigos relacionados
- Call-to-action para newsletter

### Página de Categorias (/categorias)
- Listagem completa de todos os artigos
- Busca funcional por título, conteúdo e autor
- Filtros por categoria
- Toggle entre visualização em grid e lista
- Overview das categorias com artigos recentes

### Página Sobre (/sobre)
- Informações sobre o blog e missão
- Estatísticas do blog
- Seção de valores e princípios
- Apresentação da equipe com fotos
- Call-to-action para contato

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou pnpm

### Instalação e Execução

1. **Instalar dependências:**
   ```bash
   npm install
   # ou
   pnpm install
   ```

2. **Executar em modo de desenvolvimento:**
   ```bash
   npm run dev
   # ou
   pnpm run dev
   ```

3. **Acessar no navegador:**
   ```
   http://localhost:5173
   ```

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter

## 🎯 Conteúdo de Exemplo

O blog inclui artigos de exemplo sobre:
- Inteligência Artificial
- Desenvolvimento Web (React, JavaScript)
- DevOps e Automação
- Desenvolvimento Mobile
- Cloud Computing
- Segurança em APIs

## 🎨 Personalização

### Cores e Tema
As cores podem ser personalizadas no arquivo `src/App.css` através das variáveis CSS customizadas.

### Conteúdo
Os artigos de exemplo estão definidos no array `sampleArticles` em `src/pages/HomePage.jsx`. Você pode:
- Adicionar novos artigos
- Modificar categorias
- Alterar informações dos autores
- Trocar imagens (recomenda-se usar Unsplash para qualidade)

### Componentes
Todos os componentes são modulares e podem ser facilmente customizados:
- `Header.jsx` - Navegação e branding
- `ArticleCard.jsx` - Layout dos artigos
- `Footer.jsx` - Rodapé e links

## 📱 Responsividade

O blog é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Modo Escuro

O modo escuro é implementado com:
- Toggle no header
- Persistência da preferência
- Transições suaves entre temas
- Cores otimizadas para leitura

## 🗺️ Rotas Disponíveis

- `/` - Página inicial
- `/artigo/:id` - Página de artigo individual
- `/categorias` - Página de todas as categorias e artigos
- `/categoria/:slug` - Filtro por categoria específica
- `/sobre` - Página sobre o blog

## 🔧 Próximos Passos

Para expandir o blog, considere adicionar:
- Sistema de comentários
- Busca avançada com filtros
- Sistema de tags
- RSS feed
- SEO otimizado
- CMS headless (Strapi, Contentful)
- Sistema de usuários e autenticação
- Analytics e métricas

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

---

Desenvolvido com ❤️ para a comunidade tech brasileira.

