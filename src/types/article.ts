export interface Article {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  readingTime: number; // minutes
}

export interface ArticleListItem
  extends Omit<Article, "content"> {}

export interface PaginatedArticles {
  articles: ArticleListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
