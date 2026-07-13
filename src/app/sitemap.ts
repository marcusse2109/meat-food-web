import type { MetadataRoute } from "next";
import { getArticles, getMarketingPages, getProductCategories, getProducts, getSolutions } from "@/services/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://demo.mocvietfoods.vn";
  const staticRoutes = ["", "/san-pham", "/giai-phap", "/thong-tin", "/vao-bep", "/lien-he", "/nhan-bao-gia", "/tuyen-dung"];
  const routes = [
    ...staticRoutes,
    ...getMarketingPages().map((page) => `/${page.slug}`),
    ...getProductCategories().map((category) => `/san-pham/${category.slug}`),
    ...getProducts().map((product) => `/san-pham/${product.category}/${product.slug}`),
    ...getSolutions().map((solution) => `/giai-phap/${solution.slug}`),
    ...getArticles().map((article) => article.category === "cong-thuc" || article.category === "video" ? `/vao-bep/${article.category}/${article.slug}` : `/thong-tin/${article.category}/${article.slug}`),
  ];
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date("2026-07-13"), changeFrequency: route ? "monthly" : "weekly", priority: route ? 0.7 : 1 }));
}
