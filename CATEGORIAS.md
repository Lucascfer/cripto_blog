# Sistema de Categorias do Blog

## Visão Geral

O sistema de categorias do blog é responsável por organizar e exibir artigos por área de conhecimento. As categorias são extraídas automaticamente dos metadados dos posts e oferecem uma experiência de navegação intuitiva para os usuários.

## Como Funciona

### 1. Extração de Categorias

As categorias são extraídas automaticamente dos arquivos markdown na pasta `/posts/`. Cada post deve ter um campo `category` no frontmatter:

```yaml
---
title: "Título do Artigo"
date: "2024-01-12"
author: "Nome do Autor"
category: "Desenvolvimento Web"
---
```

### 2. Categorias Disponíveis

O sistema suporta as seguintes categorias:

| Categoria | Ícone | Descrição |
|-----------|-------|-----------|
| **Desenvolvimento Web** | Code | Frameworks, bibliotecas e melhores práticas para desenvolvimento frontend e backend |
| **Inteligência Artificial** | Cpu | Tendências, algoritmos e aplicações práticas de IA e machine learning |
| **Mobile** | Smartphone | Desenvolvimento nativo e multiplataforma para iOS e Android |
| **Cloud Computing** | Cloud | Serviços em nuvem, arquiteturas e soluções escaláveis |
| **DevOps** | Zap | Ferramentas, práticas e metodologias para integração e entrega contínua |
| **Segurança** | Shield | Proteção de dados, vulnerabilidades e melhores práticas de segurança |

### 3. Funcionalidades da Página de Artigos

#### Filtros e Busca
- **Filtro por categoria**: Permite filtrar artigos por categoria específica
- **Busca textual**: Procura em título, resumo e autor dos artigos
- **Visualização**: Alterna entre grid e lista de artigos

#### Estatísticas
- **Total de artigos**: Número total de artigos no blog
- **Número de categorias**: Quantidade de categorias disponíveis
- **Média por categoria**: Distribuição média de artigos por categoria
- **Categoria com mais artigos**: Categoria que possui mais conteúdo

#### Seção de Categorias
Cada categoria exibe:
- **Ícone representativo**: Identificação visual da categoria
- **Nome e contagem**: Título e número de artigos
- **Porcentagem do total**: Representação percentual no blog
- **Descrição detalhada**: Explicação do conteúdo da categoria
- **Artigos em destaque**: 3 artigos mais recentes da categoria
- **Botão de acesso**: Filtra automaticamente por categoria

## Estrutura do Código

### Componente Principal: `ArticlesPage.jsx`

```javascript
// Estados principais
const [selectedCategory, setSelectedCategory] = useState('all')
const [searchTerm, setSearchTerm] = useState('')
const [viewMode, setViewMode] = useState('grid')
const [posts, setPosts] = useState([])
const [categories, setCategories] = useState([])
```

### Funções Utilitárias: `utils.js`

#### `extractCategories(posts)`
Extrai categorias únicas dos posts e calcula estatísticas:

```javascript
export function extractCategories(posts) {
  const categoryCounts = {};
  
  posts.forEach(post => {
    if (post.category) {
      categoryCounts[post.category] = (categoryCounts[post.category] || 0) + 1;
    }
  });
  
  return Object.entries(categoryCounts).map(([name, count]) => ({
    name,
    count,
    slug: name.toLowerCase().replace(/\s+/g, '-')
  }));
}
```

## Adicionando Novas Categorias

Para adicionar uma nova categoria:

1. **Adicione o ícone** no mapeamento de `categoryIcons`:
```javascript
const categoryIcons = {
  "Nova Categoria": NovoIcon,
  // ... outras categorias
}
```

2. **Adicione a descrição** no mapeamento de `categoryDescriptions`:
```javascript
const categoryDescriptions = {
  "Nova Categoria": "Descrição detalhada da nova categoria",
  // ... outras categorias
}
```

3. **Use a categoria** nos posts markdown:
```yaml
---
category: "Nova Categoria"
---
```

## Melhorias Implementadas

### Comentários Detalhados
- Documentação completa do componente principal
- Explicação de cada função e estado
- Comentários explicativos em seções importantes

### Estatísticas Avançadas
- Dashboard com métricas gerais
- Porcentagens de distribuição por categoria
- Contadores dinâmicos

### Interface Melhorada
- Ícones específicos para cada categoria
- Descrições detalhadas
- Artigos em destaque por categoria
- Informações de tempo de leitura

### Experiência do Usuário
- Filtros intuitivos
- Busca em tempo real
- Estados de loading
- Mensagens informativas

## Considerações Técnicas

### Performance
- Carregamento assíncrono de posts
- Filtros otimizados
- Renderização condicional

### Acessibilidade
- Navegação por teclado
- Labels descritivos
- Contraste adequado

### Responsividade
- Layout adaptativo
- Grid responsivo
- Componentes mobile-friendly

## Próximas Melhorias

- [ ] Filtros por tags
- [ ] Ordenação personalizada
- [ ] Favoritos por categoria
- [ ] Notificações por categoria
- [ ] Analytics de visualização por categoria 