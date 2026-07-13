import type { MetadataRoute } from "next";
import { getArticles, getProductCategories, getProducts, getSolutions } from "@/services/content";
import { articleHref, productCategoryHref, productHref } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://demo.mocvietfoods.vn";
  const staticRoutes = ["", "/san-pham", "/giai-phap", "/thong-tin", "/thong-tin/tin-cong-ty", "/thong-tin/kien-thuc", "/thong-tin/tin-tuc", "/vao-bep", "/vao-bep/cac-mon-an-ngon", "/vao-bep/video-huong-dan", "/khach-hang-doi-tac", "/lien-he", "/nhan-bao-gia", "/tuyen-dung"];
  const aboutRoutes = [
    "/gioi-thieu/tong-quan-cong-ty",
    "/gioi-thieu/tai-sao-chon-chung-toi",
    "/gioi-thieu/doi-tac-thuong-hieu",
    "/gioi-thieu/chung-nhan",
  ];
  const routes = [
    ...staticRoutes,
    ...aboutRoutes,
    ...getProductCategories().map(productCategoryHref),
    ...getProducts().map(productHref),
    ...getSolutions().map((solution) => `/giai-phap/${solution.slug}`),
    ...getArticles().map(articleHref),
  ];
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date("2026-07-13"), changeFrequency: route ? "monthly" : "weekly", priority: route ? 0.7 : 1 }));
}
