// Dados dos autores do blog
export const AUTHORS = {
  Apollo: {
    name: "Apollo",
    bio: "Fullstack developer com foco em soluções inteligentes e automações. Atua com React, Next.js e Node.js, integrando APIs e arquitetando sistemas escaláveis. Apaixonado por transformar ideias em produtos digitais com UX afiada, IA na veia e código limpo na prática. Visionário, pragmático e sempre de olho no próximo desafio.",
    avatar: "src/assets/apollo_profile.png",
    social: {},
  },
};

// Função para obter dados do autor
export function getAuthorData(authorName) {
  return (
    AUTHORS[authorName] || {
      name: authorName,
      bio: "Autor contribuinte do blog",
      avatar: null,
      social: {},
    }
  );
}

// Função para obter avatar do autor
export function getAuthorAvatar(authorName) {
  const author = getAuthorData(authorName);
  return author.avatar;
}

// Função para obter todos os autores
export function getAllAuthors() {
  return Object.values(AUTHORS);
}
