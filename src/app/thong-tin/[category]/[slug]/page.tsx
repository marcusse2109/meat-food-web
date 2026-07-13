import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, InlineQuote } from "@/components/ui";
import { getArticleBySlug, getArticles } from "@/services/content";

export function generateStaticParams() { return getArticles().filter((article) => !["cong-thuc", "video"].includes(article.category)).map((article) => ({ category: article.category, slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const article = getArticleBySlug(slug); return article ? { title: article.title, description: article.excerpt } : {}; }

export default async function ArticleDetail({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.category !== category || ["cong-thuc", "video"].includes(article.category)) notFound();
  const label = article.category === "kien-thuc" ? "Kiến thức" : article.category === "tin-cong-ty" ? "Tin công ty" : "Tin tức";
  return <><article className="article-detail"><div className="container article-detail__header"><Breadcrumbs items={[{ label: "Thông tin", href: "/thong-tin" }, { label }]} /><span className="eyebrow">{label}</span><h1>{article.title}</h1><div className="article-meta"><span>{article.date}</span><span>{article.readTime}</span><span>Nội dung demo</span></div></div><div className="container article-detail__cover image-wrap"><Image src={article.image} alt={article.title} fill priority sizes="100vw" /></div><div className="article-body"><p className="article-intro">{article.excerpt}</p><p>Đây là nội dung minh họa để trình bày bố cục bài viết, typography và trải nghiệm đọc. Nội dung chuyên môn chính thức sẽ được đội ngũ doanh nghiệp biên tập và kiểm duyệt trước khi xuất bản.</p><h2>Điều cần ưu tiên trong vận hành</h2><p>Mỗi mô hình có quy mô, thực đơn và nhịp giao nhận khác nhau. Vì vậy, tiêu chí lựa chọn sản phẩm cần xuất phát từ nhu cầu thực tế thay vì một danh sách cố định.</p><ul><li><CheckCircle2 /> Xác định rõ quy cách và định lượng mong muốn.</li><li><CheckCircle2 /> Kiểm tra điều kiện tiếp nhận và bảo quản tại điểm bán.</li><li><CheckCircle2 /> Thống nhất tần suất giao nhận và đầu mối phối hợp.</li></ul><blockquote>Thông tin rõ ràng ngay từ đầu giúp hai bên xây dựng phương án hợp tác hiệu quả và bền vững hơn.</blockquote><p>Khi dữ liệu Strapi được tích hợp, nội dung tại đây sẽ được quản lý hoàn toàn từ CMS, bao gồm tiêu đề, ảnh, nội dung chi tiết và metadata SEO.</p><Link className="text-link text-link--large" href="/thong-tin"><ArrowLeft size={18} /> Quay lại trang thông tin</Link></div></article><InlineQuote /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: article.title, image: article.image, datePublished: "2026-07-10", inLanguage: "vi-VN" }) }} /></>;
}

