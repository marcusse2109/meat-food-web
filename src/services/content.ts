import {
  articles,
  marketingPages,
  productCategories,
  products,
  solutions,
} from "@/data/site";

// Local content gateway. Giai đoạn Strapi chỉ thay phần triển khai các hàm này.
export const getProductCategories = () => productCategories;
export const getProducts = () => products;
export const getFeaturedProducts = () => products.filter((product) => product.featured);
export const getProductsByCategory = (category: string) =>
  products.filter((product) => product.category === category);
export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
export const getProductCategory = (slug: string) =>
  productCategories.find((category) => category.slug === slug);
export const getSolutions = () => solutions;
export const getSolutionBySlug = (slug: string) =>
  solutions.find((solution) => solution.slug === slug);
export const getArticles = () => articles;
export const getArticleBySlug = (slug: string) =>
  articles.find((article) => article.slug === slug);
export const getMarketingPages = () => marketingPages;
export const getMarketingPage = (slug: string) =>
  marketingPages.find((page) => page.slug === slug);
