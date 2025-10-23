import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Filter, Grid, List, Code, Cpu, Smartphone, Cloud, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getAllPosts, extractCategories } from '@/lib/utils'
import ArticleCard from '../components/ArticleCard'

/**
 * ArticlesPage - Página de artigos do blog
 * 
 * Esta página permite aos usuários:
 * - Visualizar todos os artigos organizados por categoria
 * - Filtrar artigos por categoria específica
 * - Buscar artigos por título, resumo ou autor
 * - Alternar entre visualização em grid ou lista
 * - Ver estatísticas detalhadas de cada categoria
 * 
 * As categorias são extraídas automaticamente dos metadados dos posts
 * e incluem ícones, descrições e estatísticas atualizadas.
 */
const ArticlesPage = () => {
  // Hook para acessar parâmetros da URL
  const [searchParams] = useSearchParams()
  
  // Estados para gerenciar filtros e visualização
  const [selectedCategory, setSelectedCategory] = useState('all') // Categoria selecionada para filtro
  const [searchTerm, setSearchTerm] = useState('') // Termo de busca
  const [viewMode, setViewMode] = useState('grid') // Modo de visualização: 'grid' ou 'list'
  const [posts, setPosts] = useState([]) // Todos os posts carregados
  const [categories, setCategories] = useState([]) // Categorias extraídas dos posts
  const [loading, setLoading] = useState(true) // Estado de carregamento

  // Scroll para o topo quando a página carregar ou filtros mudarem
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedCategory, searchTerm]);

  useEffect(() => {
    /**
     * Carrega todos os posts e extrai as categorias
     * 
     * Processo:
     * 1. Carrega todos os posts usando getAllPosts()
     * 2. Extrai categorias únicas usando extractCategories()
     * 3. Adiciona ícones e descrições personalizadas para cada categoria
     * 4. Calcula estatísticas (contagem, porcentagem do total)
     */
    const loadPosts = async () => {
      try {
        // Carrega todos os posts do diretório /posts
        const allPosts = await getAllPosts()
        setPosts(allPosts)
        
        // Extrai categorias dos posts usando a função utilitária
        const categoriesData = extractCategories(allPosts)
        
        // Mapeamento de ícones para cada categoria
        // Cada categoria tem um ícone específico do Lucide React
        const categoryIcons = {
          "Desenvolvimento Web": Code,        // Ícone de código para web dev
          "Inteligência Artificial": Cpu,     // Ícone de CPU para IA
          "Mobile": Smartphone,               // Ícone de smartphone para mobile
          "Cloud Computing": Cloud,           // Ícone de nuvem para cloud
          "DevOps": Zap,                      // Ícone de raio para DevOps
          "Segurança": Shield                 // Ícone de escudo para segurança
        }
        
        // Descrições detalhadas para cada categoria
        // Ajudam os usuários a entender o conteúdo de cada categoria
        const categoryDescriptions = {
          "Desenvolvimento Web": "Frameworks, bibliotecas e melhores práticas para desenvolvimento frontend e backend",
          "Inteligência Artificial": "Tendências, algoritmos e aplicações práticas de IA e machine learning",
          "Mobile": "Desenvolvimento nativo e multiplataforma para iOS e Android",
          "Cloud Computing": "Serviços em nuvem, arquiteturas e soluções escaláveis",
          "DevOps": "Ferramentas, práticas e metodologias para integração e entrega contínua",
          "Segurança": "Proteção de dados, vulnerabilidades e melhores práticas de segurança"
        }
        
        // Combina os dados das categorias com ícones e descrições
        const categoriesWithDetails = categoriesData.map(category => ({
          ...category,
          icon: categoryIcons[category.name] || Code, // Fallback para Code se não encontrar ícone
          description: categoryDescriptions[category.name] || "Artigos sobre tecnologia e inovação"
        }))
        
        setCategories(categoriesWithDetails)
      } catch (error) {
        console.error('Erro ao carregar posts:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  // useEffect para lidar com parâmetros da URL
  useEffect(() => {
    const categoria = searchParams.get('categoria')
    if (categoria) {
      setSelectedCategory(categoria)
    }
  }, [searchParams])

  /**
   * Filtra artigos com base na categoria selecionada e termo de busca
   * 
   * @returns {Array} Array de artigos filtrados
   */
  const filteredArticles = posts.filter(article => {
    // Filtro por categoria: 'all' mostra todos, senão filtra pela categoria específica
    const matchesCategory = selectedCategory === 'all' || 
      article.category?.toLowerCase().includes(selectedCategory.toLowerCase())
    
    // Filtro por busca: procura no título, resumo e autor
    const matchesSearch = article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author?.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesCategory && matchesSearch
  })

  /**
   * Agrupa artigos por categoria para exibição na seção de categorias
   * 
   * @returns {Object} Objeto com categorias como chaves e arrays de artigos como valores
   */
  const articlesByCategory = categories.reduce((acc, category) => {
    acc[category.name] = posts.filter(article => 
      article.category === category.name
    )
    return acc
  }, {})

  // Componente de loading enquanto carrega os posts
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Carregando artigos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      {/* Header da página */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Todos os Artigos
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore nosso acervo completo de artigos sobre tecnologia, 
            organizados por categoria para facilitar sua navegação.
          </p>
        </div>

        {/* Barra de busca e filtros */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Campo de busca */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            {/* Toggle de modo de visualização */}
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Filtros de categoria */}
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
            >
              Todas as Categorias
            </Button>
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={selectedCategory === category.name ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.name)}
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Seção de resultados */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contador de resultados */}
        <div className="mb-8">
          <p className="text-muted-foreground">
            {filteredArticles.length} artigo{filteredArticles.length !== 1 ? 's' : ''} encontrado{filteredArticles.length !== 1 ? 's' : ''}
            {selectedCategory !== 'all' && ` em ${selectedCategory}`}
            {searchTerm && ` para "${searchTerm}"`}
          </p>
        </div>

        {/* Grid/Lista de artigos */}
        {filteredArticles.length > 0 ? (
          <div className={
            viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-6"
          }>
            {filteredArticles.map((article) => (
              <Link key={article.slug} to={`/artigo/${article.slug}`}>
                <ArticleCard 
                  article={article} 
                  featured={viewMode === 'list'}
                />
              </Link>
            ))}
          </div>
        ) : (
          // Estado vazio quando não há resultados
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Nenhum artigo encontrado
            </h3>
            <p className="text-muted-foreground mb-6">
              Tente ajustar os filtros ou termo de busca para encontrar o que procura.
            </p>
            <Button
              onClick={() => {
                setSelectedCategory('all')
                setSearchTerm('')
              }}
            >
              Limpar filtros
            </Button>
          </div>
        )}
      </div>

      {/* Seção de visão geral das categorias - Melhorada com comentários e estatísticas */}
      <section className="py-16 bg-muted/30 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
            Explore por Categoria
          </h2>
          <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
            Navegue pelos nossos artigos organizados por área de conhecimento. 
            Cada categoria contém artigos especializados e atualizados sobre as principais tendências tecnológicas.
          </p>
          
          {/* Dashboard de estatísticas gerais */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{posts.length}</div>
              <div className="text-sm text-muted-foreground">Total de Artigos</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">{categories.length}</div>
              <div className="text-sm text-muted-foreground">Categorias</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">
                {Math.round(posts.length / categories.length)}
              </div>
              <div className="text-sm text-muted-foreground">Média por Categoria</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border">
              <div className="text-2xl font-bold text-primary">
                {categories.reduce((max, cat) => cat.count > max ? cat.count : max, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Mais Artigos</div>
            </div>
          </div>
          
          {/* Grid de categorias com detalhes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category) => {
              const IconComponent = category.icon
              const categoryArticles = articlesByCategory[category.name] || []
              
              return (
                <div
                  key={category.name}
                  className="bg-card border rounded-xl p-6 hover:shadow-md transition-all duration-300"
                >
                  {/* Header da categoria com ícone e estatísticas */}
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 mr-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {category.count} artigo{category.count !== 1 ? 's' : ''} • {Math.round((category.count / posts.length) * 100)}% do total
                      </p>
                    </div>
                  </div>
                  
                  {/* Descrição da categoria */}
                  <p className="text-muted-foreground mb-4 text-sm">
                    {category.description}
                  </p>
                  
                  {/* Artigos em destaque da categoria */}
                  <div className="space-y-3 mb-4">
                    <h4 className="font-medium text-foreground text-sm">Artigos em Destaque:</h4>
                    {categoryArticles.slice(0, 3).map((article) => (
                      <Link
                        key={article.slug}
                        to={`/artigo/${article.slug}`}
                        className="block p-3 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <h5 className="font-medium text-foreground mb-1 line-clamp-2 text-sm">
                          {article.title}
                        </h5>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <span>{article.author}</span>
                          <span className="mx-2">•</span>
                          <span>{article.date}</span>
                          {article.readTime && (
                            <>
                              <span className="mx-2">•</span>
                              <span>{article.readTime}</span>
                            </>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                  
                  {/* Botão para ver todos os artigos da categoria */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() => setSelectedCategory(category.name)}
                  >
                    Ver todos os {category.count} artigos de {category.name}
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Seção de newsletter */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Não perca nenhum artigo
            </h2>
            <p className="text-muted-foreground mb-8">
              Receba notificações sobre novos artigos das suas categorias favoritas.
            </p>
            
            <div className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                placeholder="Seu melhor email"
                className="flex-1 px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <Button className="px-6">
                Inscrever
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ArticlesPage

