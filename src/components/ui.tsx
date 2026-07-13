import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Article, Product } from "@/types/content";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Đường dẫn trang">
      <Link href="/">Trang chủ</Link>
      {items.map((item) => (
        <span key={item.label}>
          <ChevronRight size={14} aria-hidden="true" />
          {item.href ? <Link href={item.href}>{item.label}</Link> : <b>{item.label}</b>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <Breadcrumbs items={breadcrumbs} />
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <Link className="text-link" href="/nhan-bao-gia">
            Trao đổi nhu cầu <ArrowRight size={18} />
          </Link>
        </div>
        <div className="page-hero__media image-wrap">
          <Image src={image} alt="" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
          <span className="media-caption">Hình ảnh minh họa</span>
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-card__media image-wrap" href={`/san-pham/${product.category}/${product.slug}`}>
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 100vw, 33vw" />
        <span>{product.origin}</span>
      </Link>
      <div className="product-card__body">
        <p>{product.packaging}</p>
        <h3><Link href={`/san-pham/${product.category}/${product.slug}`}>{product.name}</Link></h3>
        <Link className="text-link" href={`/san-pham/${product.category}/${product.slug}`}>
          Xem sản phẩm <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export function ArticleCard({ article, hrefBase = "/thong-tin" }: { article: Article; hrefBase?: string }) {
  const href = `${hrefBase}/${article.category}/${article.slug}`;
  return (
    <article className="article-card">
      <Link className="article-card__media image-wrap" href={href}>
        <Image src={article.image} alt={article.title} fill sizes="(max-width: 700px) 100vw, 33vw" />
      </Link>
      <div className="article-card__body">
        <div className="article-meta"><span>{article.date}</span><span>{article.readTime}</span></div>
        <h3><Link href={href}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link className="text-link" href={href}>Đọc tiếp <ArrowRight size={17} /></Link>
      </div>
    </article>
  );
}

export function InlineQuote() {
  return (
    <section className="inline-quote">
      <div className="container inline-quote__inner">
        <div>
          <span className="eyebrow eyebrow--light">Giải pháp cho doanh nghiệp</span>
          <h2>Cùng tìm danh mục phù hợp với mô hình của bạn</h2>
        </div>
        <Link className="button button--cream" href="/nhan-bao-gia">Nhận tư vấn <ArrowRight size={18} /></Link>
      </div>
    </section>
  );
}

