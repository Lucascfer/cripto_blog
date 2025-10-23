import { Search, Menu, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const Header = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg flex items-center justify-center">
              <img src="src/assets/apollo_dourado_2.png" alt="" />
            </div>
            <span className="text-xl font-bold text-foreground">ApolloTech</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`transition-colors font-medium ${
                isActive('/') 
                  ? 'text-primary' 
                  : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Início
            </Link>
            <Link 
              to="/artigos" 
              className={`transition-colors font-medium ${
                isActive('/artigos') 
                  ? 'text-primary' 
                  : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Artigos
            </Link>
            <Link 
              to="/sobre" 
              className={`transition-colors font-medium ${
                isActive('/sobre') 
                  ? 'text-primary' 
                  : 'text-foreground/80 hover:text-foreground'
              }`}
            >
              Sobre
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            {/* <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-4 w-4" />
            </Button> */}

            {/* Dark Mode Toggle */}
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="cursor-pointer">
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* Mobile Menu */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className={`transition-colors font-medium ${
                  isActive('/') 
                    ? 'text-primary' 
                    : 'text-foreground/80 hover:text-foreground'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                to="/artigos" 
                className={`transition-colors font-medium ${
                  isActive('/artigos') 
                    ? 'text-primary' 
                    : 'text-foreground/80 hover:text-foreground'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Artigos
              </Link>
              <Link 
                to="/sobre" 
                className={`transition-colors font-medium ${
                  isActive('/sobre') 
                    ? 'text-primary' 
                    : 'text-foreground/80 hover:text-foreground'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
