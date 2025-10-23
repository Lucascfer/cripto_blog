import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const ArticleCard = ({ article, featured = false }) => {
  const {
    title,
    excerpt,
    author,
    date,
    readTime,
    category,
    image,
    tags = []
  } = article

  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-2xl bg-card border shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-[16/9] overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
              {category}
            </span>
            <div className="flex items-center text-muted-foreground text-sm">
              <Calendar className="h-3 w-3 mr-1" />
              {date}
            </div>
            <div className="flex items-center text-muted-foreground text-sm">
              <Clock className="h-3 w-3 mr-1" />
              {readTime}
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
            {title}
          </h2>
          
          <p className="text-muted-foreground mb-4 line-clamp-3">
            {excerpt}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {author.charAt(0)}
                </span>
              </div>
              <span className="text-sm font-medium text-foreground">{author}</span>
            </div>
            
            <Button variant="ghost" size="sm" className="group/btn">
              Ler mais
              <ArrowRight className="h-3 w-3 ml-1 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
      <div className="aspect-[16/10] overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-md">
            {category}
          </span>
          <div className="flex items-center text-muted-foreground text-xs">
            <Calendar className="h-3 w-3 mr-1" />
            {date}
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xs font-medium">
                {author.charAt(0)}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{author}</span>
          </div>
          
          <div className="flex items-center text-muted-foreground text-xs">
            <Clock className="h-3 w-3 mr-1" />
            {readTime}
          </div>
        </div>
      </div>
    </article>
  )
}

export default ArticleCard

