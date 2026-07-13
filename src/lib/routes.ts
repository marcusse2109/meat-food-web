import type { Article, Product, ProductCategory } from "@/types/content";

const rawMeatSegments: Record<string, string> = {
  "thit-nhap-khau": "nhap-khau",
  "thit-xuat-khau": "xuat-khau",
};

export function productCategoryHref(category: ProductCategory | string) {
  const slug = typeof category === "string" ? category : category.slug;
  const rawMeatSegment = rawMeatSegments[slug];

  return rawMeatSegment
    ? `/san-pham/thit-nguyen-lieu/${rawMeatSegment}`
    : `/san-pham/${slug}`;
}

export function productHref(product: Product) {
  return `${productCategoryHref(product.category)}/${product.slug}`;
}

export function articleHref(article: Article) {
  if (article.category === "cong-thuc") {
    return `/vao-bep/cac-mon-an-ngon/${article.slug}`;
  }

  if (article.category === "video") {
    return `/vao-bep/video-huong-dan/${article.slug}`;
  }

  return `/thong-tin/${article.category}/${article.slug}`;
}
