import { useState, useEffect } from 'react'
import { Search, TrendingUp, Code, Cpu, Smartphone, Cloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import { getAllPosts, extractCategories } from '@/lib/utils'

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])

  // Scroll para o topo quando a página carregar ou termo de busca mudar
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [searchTerm]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const allPosts = await getAllPosts()
        setPosts(allPosts)
        
        // Extrair categorias dos posts
        const categoriesData = extractCategories(allPosts)
        
        // Adicionar ícones às categorias
        const categoryIcons = {
          "Desenvolvimento Web": Code,
          "Inteligência Artificial": Cpu,
          "Mobile": Smartphone,
          "Cloud Computing": Cloud,
          "DevOps": Code,
          "Segurança": Code
        }
        
        const categoriesWithIcons = categoriesData.map(category => ({
          ...category,
          icon: categoryIcons[category.name] || Code
        }))
        
        setCategories(categoriesWithIcons)
      } catch (error) {
        console.error('Erro ao carregar posts:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  // Filtrar posts baseado no termo de busca
  const filteredPosts = posts.filter(post => 
    post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const featuredArticle = filteredPosts[0]
  const regularArticles = filteredPosts.slice(1, 7) // Limitar a 6 artigos regulares

  if (loading) {
    return (
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Carregando artigos...</p>
        </div>
      </main>
    )
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Explorando o Futuro da
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Tecnologia
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Artigos aprofundados, análises e insights sobre as últimas tendências 
              em desenvolvimento, inteligência artificial e inovação tecnológica.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Featured Article */}
          {featuredArticle && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2 text-primary" />
                Artigo em Destaque
              </h2>
              <Link to={`/artigo/${featuredArticle.slug}`}>
                <ArticleCard article={featuredArticle} featured={true} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              Explore por Categoria
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => {
                const IconComponent = category.icon
                return (
                  <Link
                    key={category.name}
                    to="/artigos"
                    className="bg-card border rounded-xl p-6 text-center hover:shadow-md transition-all duration-300 cursor-pointer group"
                  >
                    <IconComponent className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count} artigos</p>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles */}
      {regularArticles.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                Últimos Artigos
              </h2>
              <Link to="/artigos">
                <Button variant="outline">
                  Ver todos os artigos
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularArticles.map((article) => (
                <Link key={article.slug} to={`/artigo/${article.slug}`}>
                  <ArticleCard article={article} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Fique por Dentro das Novidades
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Receba os melhores artigos sobre tecnologia diretamente no seu email. 
            Sem spam, apenas conteúdo de qualidade.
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
      </section>
    </main>
  )
}

export default HomePage

