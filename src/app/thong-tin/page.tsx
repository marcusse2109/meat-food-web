import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard, Breadcrumbs, SectionHeading } from "@/components/ui";
import { getArticles } from "@/services/content";

export const metadata: Metadata = { title: "Thông tin & kiến thức", description: "Tin công ty, kiến thức và cập nhật ngành thực phẩm." };

export default function InformationPage() {
  const articles = getArticles().filter((article) => !["cong-thuc", "video"].includes(article.category));
  const featured = articles[0];
  return <><section className="listing-hero"><div className="container"><Breadcrumbs items={[{ label: "Thông tin" }]} /><span className="eyebrow">Góc thông tin</span><h1>Hiểu sản phẩm, vận hành hiệu quả hơn</h1><p>Cập nhật kiến thức, góc nhìn và câu chuyện dành cho đối tác trong ngành thực phẩm.</p></div></section>{featured && <section className="featured-story"><div className="container featured-story__grid"><div className="image-wrap"><Image src={featured.image} alt={featured.title} fill priority sizes="(max-width: 800px) 100vw, 55vw" /></div><div><span className="eyebrow">Bài viết nổi bật</span><p>{featured.date} · {featured.readTime}</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><Link className="text-link text-link--large" href={`/thong-tin/${featured.category}/${featured.slug}`}>Đọc bài viết <ArrowRight size={18} /></Link></div></div></section>}<section className="section"><div className="container"><SectionHeading eyebrow="Mới cập nhật" title="Thông tin dành cho doanh nghiệp" /><div className="article-grid">{articles.map((article) => <ArticleCard article={article} key={article.slug} />)}</div></div></section></>;
}

