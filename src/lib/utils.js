import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Função simples para converter markdown básico em HTML
export function parseMarkdown(markdown) {
  if (!markdown) return '';
  
  return markdown
    // Headers
    .replace(/^### (.*$)/gm, '<h3 class="text-xl font-semibold mb-4 mt-6">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold mb-6 mt-8">$1</h2>')
    .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold mb-8 mt-10">$1</h1>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
    // Code inline
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono">$1</code>')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">$1</a>')
    // Line breaks
    .replace(/\n\n/g, '</p><p class="mb-4">')
    .replace(/\n/g, '<br>')
    // Wrap in paragraphs
    .replace(/^(.+)$/gm, '<p class="mb-4">$1</p>')
    // Clean up multiple paragraph tags
    .replace(/<\/p><p class="mb-4"><p class="mb-4">/g, '</p><p class="mb-4">')
    .replace(/<p class="mb-4"><\/p>/g, '');
}

// Função para formatar a data
function formatDate(dateString) {
  if (!dateString) return "";
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    return date.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch (error) {
    return dateString;
  }
}
 
export async function getAllPosts() {
  const postFiles = import.meta.glob("/posts/*.md", { as: "raw" });
  const posts = [];

  for (const path in postFiles) {
    try {
      const raw = await postFiles[path]();

      // Extrai o frontmatter entre '---'
      const frontmatterMatch = raw.match(/^---\s*([\s\S]*?)\s*---/);
      let data = {};
      let content = raw;

      if (frontmatterMatch) {
        const yaml = frontmatterMatch[1];
        content = raw.slice(frontmatterMatch[0].length).trim();

        const lines = yaml.split("\n");
        let i = 0;
        while (i < lines.length) {
          const line = lines[i].trim();

          if (line.startsWith("excerpt: >")) {
            // Captura o texto multilinha indentado após excerpt: >
            let excerptLines = [];
            i++;
            while (
              i < lines.length &&
              (lines[i].startsWith(" ") || lines[i].trim() === "")
            ) {
              excerptLines.push(lines[i].trim());
              i++;
            }
            data["excerpt"] = excerptLines.join(" ");
          } else {
            const match = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
            if (match) {
              let key = match[1];
              let value = match[2];
              value = value.replace(/^['"]|['"]$/g, "");
              
              // Trata arrays (tags)
              if (value.startsWith("[") && value.endsWith("]")) {
                value = value
                  .slice(1, -1)
                  .split(",")
                  .map((v) => v.trim().replace(/^['"]|['"]$/g, ""));
              }
              
              data[key] = value;
            }
            i++;
          }
        }
      }

      // Se não há excerpt no frontmatter, tenta extrair do conteúdo
      if (!data.excerpt) {
        const excerptMatch = content.match(/excerpt:\s*([\s\S]*?)(\n|$)/i);
        if (excerptMatch) {
          data.excerpt = excerptMatch[1].trim();
        } else {
          // Se não achar excerpt explícito, pega as primeiras 160 chars do conteúdo
          data.excerpt = content.slice(0, 160).trim() + "...";
        }
      }

      // Formata a data para exibição
      const formattedDate = formatDate(data.date);

      posts.push({
        ...data,
        content: content, // Adiciona o conteúdo markdown
        date: formattedDate,
        slug: path.split("/").pop().replace(/\.md$/, ""),
      });
    } catch (error) {
      console.error(`Erro ao processar post ${path}:`, error);
    }
  }

  // Ordena posts mais recentes primeiro
  posts.sort((a, b) => {
    const dateA = new Date(a.date || "1970-01-01");
    const dateB = new Date(b.date || "1970-01-01");
    return dateB - dateA;
  });
  
  return posts;
}

// Função para extrair categorias dos posts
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
