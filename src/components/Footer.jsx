import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-lg flex items-center justify-center">
                <img src="src/assets/apollo_dourado_2.png" alt="" />
              </div>
              <span className="text-xl font-bold text-foreground">ApolloTech</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md">
              Explorando o futuro da tecnologia através de artigos aprofundados, 
              análises e insights sobre as últimas tendências em desenvolvimento, 
              inteligência artificial e inovação.
            </p>
            {/* <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div> */}
          </div>

          {/* Categorias */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Categorias</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/artigos?categoria=Desenvolvimento Web" className="text-muted-foreground hover:text-foreground transition-colors">
                  Desenvolvimento Web
                </Link>
              </li>
              <li>
                <Link to="/artigos?categoria=Inteligência Artificial" className="text-muted-foreground hover:text-foreground transition-colors">
                  Inteligência Artificial
                </Link>
              </li>
              <li>
                <Link to="/artigos?categoria=DevOps" className="text-muted-foreground hover:text-foreground transition-colors">
                  DevOps
                </Link>
              </li>
              <li>
                <Link to="/artigos?categoria=Mobile" className="text-muted-foreground hover:text-foreground transition-colors">
                  Mobile
                </Link>
              </li>
              <li>
                <Link to="/artigos?categoria=Cloud Computing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cloud Computing
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre" className="text-muted-foreground hover:text-foreground transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Newsletter
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  RSS
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            2024 ApolloTech. Todos os direitos reservados.
          </p>
          <p className="text-muted-foreground text-sm flex items-center mt-2 sm:mt-0">
            Feito com <Heart className="h-4 w-4 mx-1 text-red-500" /> para a comunidade tech
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
