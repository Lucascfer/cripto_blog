import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Target, Users, Lightbulb, Award, Mail, Github, Twitter, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getAllPosts, extractCategories } from '@/lib/utils'

const AboutPage = () => {
  // Estados para dados dinâmicos
  const [postsCount, setPostsCount] = useState(0)
  const [categoriesCount, setCategoriesCount] = useState(0)
  const [loading, setLoading] = useState(true)

  // Scroll para o topo quando a página carregar
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Carrega dados dos posts e categorias
  useEffect(() => {
    const loadData = async () => {
      try {
        const posts = await getAllPosts()
        const categories = extractCategories(posts)
        
        setPostsCount(posts.length)
        setCategoriesCount(categories.length)
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const teamMembers = [
    {
      name: "Apollo",
      role: "Desenvolvedor Fullstack",
      bio: "Fullstack developer com foco em soluções inteligentes e automações. Atua com React, Next.js e Node.js, integrando APIs e arquitetando sistemas escaláveis. Apaixonado por transformar ideias em produtos digitais com UX afiada, IA na veia e código limpo na prática. Visionário, pragmático e sempre de olho no próximo desafio.",
      image: "src/assets/apollo_profile.png",
    }
  ]

  const values = [
    {
      icon: Target,
      title: "Precisão Técnica",
      description: "Nossos artigos passam por rigorosa revisão técnica para garantir informações precisas e atualizadas."
    },
    {
      icon: Users,
      title: "Comunidade",
      description: "Acreditamos no poder da comunidade tech brasileira e na importância de compartilhar conhecimento."
    },
    {
      icon: Lightbulb,
      title: "Inovação",
      description: "Exploramos as tecnologias mais recentes e suas aplicações práticas no mercado brasileiro."
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Priorizamos conteúdo de alta qualidade que realmente agregue valor aos profissionais de tecnologia."
    }
  ]

  const stats = [
    { 
      number: loading ? "..." : `${postsCount}`, 
      label: "Artigos Publicados" 
    },
    { number: "10k+", label: "Leitores Mensais" },
    { 
      number: loading ? "..." : `${categoriesCount}`, 
      label: "Categorias" 
    },
    { number: "1", label: "Anos Online" }
  ]

  return (
    <div className="py-8">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Sobre o
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}ApolloTech
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Somos uma plataforma dedicada a compartilhar conhecimento sobre as mais recentes 
            tendências em tecnologia, com foco especial no mercado brasileiro e na comunidade 
            de desenvolvedores de língua portuguesa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/artigos">
              <Button size="lg" className="cursor-pointer">
                Explorar Artigos
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="cursor-pointer">
              <Mail className="h-4 w-4 mr-2" />
              Entrar em Contato
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Nossa Missão
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Democratizar o acesso ao conhecimento tecnológico de qualidade, 
                criando uma ponte entre as inovações globais e a realidade do 
                mercado brasileiro de tecnologia.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Acreditamos que a informação técnica de qualidade deve ser 
                acessível a todos os profissionais, desde iniciantes até 
                especialistas experientes, contribuindo para o crescimento 
                da comunidade tech nacional.
              </p>
            </div>
            <div className="relative">
              <img src="src/assets/apollo_dourado_1.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Nossos Valores
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Os princípios que guiam nosso trabalho e definem a qualidade 
              do conteúdo que produzimos.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Nossa Equipe
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conheça os profissionais apaixonados por tecnologia que tornam 
            este projeto possível.
          </p>
        </div>
        
        <div className="flex flex-row justify-center items-center gap-8 max-w-xl mx-auto">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden ring-4 ring-primary/10 group-hover:ring-primary/20 transition-all duration-300">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-primary font-medium mb-3">
                {member.role}
              </p>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {member.bio}
              </p>
              
              
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Vamos Conversar?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Tem uma ideia para um artigo? Quer colaborar conosco? 
            Ou simplesmente quer bater um papo sobre tecnologia? 
            Adoraríamos ouvir de você!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              <Mail className="h-4 w-4 mr-2" />
              contato@techblog.com
            </Button>
            <Button variant="outline" size="lg">
              <Github className="h-4 w-4 mr-2" />
              Contribuir no GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Acompanhe Nossa Jornada
          </h2>
          <p className="text-muted-foreground mb-8">
            Receba atualizações sobre novos artigos, eventos e novidades 
            do mundo tech diretamente no seu email.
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
    </div>
  )
}

export default AboutPage
