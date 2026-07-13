export type ProductCategory = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
};

export type Product = {
  slug: string;
  category: string;
  name: string;
  shortName: string;
  description: string;
  origin: string;
  packaging: string;
  storage: string;
  image: string;
  featured?: boolean;
};

export type Solution = {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
};

export type Article = {
  slug: string;
  category: "tin-cong-ty" | "kien-thuc" | "tin-tuc" | "cong-thuc" | "video";
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readTime: string;
};

export type MarketingPage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  highlights: { title: string; description: string }[];
};

export type NavigationItem = {
  label: string;
  href?: string;
  description?: string;
  children?: NavigationItem[];
};
