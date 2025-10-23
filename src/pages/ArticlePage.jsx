import { useParams, Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  BookmarkPlus,
  Heart,
  MessageCircle,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllPosts, parseMarkdown } from "@/lib/utils";
import { getAuthorData } from "@/data/authors";
import ArticleCard from "../components/ArticleCard";
import { useState, useEffect } from "react";

const ArticlePage = () => {
  const { slug } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [article, setArticle] = useState(null);

  // Scroll para o topo quando a página carregar ou slug mudar
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const allPosts = await getAllPosts();
        setPosts(allPosts);

        // Encontrar o artigo pelo slug
        const foundArticle = allPosts.find((post) => post.slug === slug);
        setArticle(foundArticle);
      } catch (error) {
        console.error("Erro ao carregar posts:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Carregando artigo...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Artigo não encontrado
          </h1>
          <Link to="/">
            <Button>Voltar ao início</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Artigos relacionados (excluindo o atual)
  const relatedArticles = posts
    .filter(
      (post) => post.slug !== article.slug && post.category === article.category
    )
    .slice(0, 3);

  // Processa o caminho da imagem para URLs absolutas
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http') || imagePath.startsWith('/')) {
      return imagePath; // Já é uma URL absoluta
    }
    return '/' + imagePath; // Converte caminho relativo em absoluto
  };

  
  return (
    <article className="py-8">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link
            to="/artigos"
            className="hover:text-foreground transition-colors"
          >
            Artigos
          </Link>
          <span>/</span>
          <span className="text-foreground">{article.title}</span>
        </nav>
      </div>

      {/* Article Header */}
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            to="/artigos"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar aos artigos
          </Link>

          {/* Category */}
          <div className="mb-4">
            <span className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            {article.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
            <div className="flex items-center">
              {(() => {
                const authorData = getAuthorData(article.author);
                return authorData.avatar ? (
                  <img
                    src={authorData.avatar}
                    alt={`Foto de perfil de ${article.author}`}
                    className="w-10 h-10 rounded-full object-cover mr-3"
                    onError={(e) => {
                      // Fallback para o círculo com inicial se a imagem falhar
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null;
              })()} 
              <div 
                className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-3"
                style={{ display: getAuthorData(article.author).avatar ? 'none' : 'flex' }}
              >
                <span className="text-white font-medium">
                  {article.author?.charAt(0) || "A"}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">
                  {article.author || "Autor"}
                </p>
                <p className="text-sm">{getAuthorData(article.author).bio || "Autor"}</p>
              </div>
            </div>

            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              {article.date}
            </div>

            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              {article.readTime}
            </div>

            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-2" />
              1.2k visualizações
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mb-8">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Compartilhar
            </Button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img
              src={getImageUrl(article.image)}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {/* Excerpt */}
            <div className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {article.excerpt}
            </div>

            {/* Conteúdo do artigo processado do markdown */}
            {article.content && (
              <div 
                className="prose prose-lg max-w-none text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: parseMarkdown(article.content) }}
              />
            )}
            
            {/* Fallback se não houver conteúdo */}
            {!article.content && (
              <div className="bg-muted/30 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Conteúdo do Artigo
                </h3>
                <p className="text-foreground/90 leading-relaxed">
                  O conteúdo completo deste artigo será desenvolvido e adicionado em breve. 
                  Por enquanto, você pode ler o resumo acima e explorar outros artigos relacionados.
                </p>
              </div>
            )}
          </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Engagement */}
          <div className="flex items-center justify-between py-6 border-t border-b">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Publicado em {article.date}
              </span>
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Compartilhar
            </Button>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              Artigos Relacionados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Link
                  key={relatedArticle.slug}
                  to={`/artigo/${relatedArticle.slug}`}
                >
                  <ArticleCard article={relatedArticle} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Gostou do artigo?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Receba mais conteúdo como este diretamente no seu email. Sem spam,
            apenas artigos de qualidade sobre tecnologia.
          </p>

          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Seu melhor email"
              className="flex-1 px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <Button className="px-6">Inscrever</Button>
          </div>
        </div>
      </section>
    </article>
  );
};

export default ArticlePage;
