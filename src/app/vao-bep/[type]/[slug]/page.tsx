import type { Metadata } from "next";
import { Clock, PlayCircle, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, InlineQuote } from "@/components/ui";
import { getArticleBySlug, getArticles } from "@/services/content";

export function generateStaticParams() { return getArticles().filter((article) => ["cong-thuc", "video"].includes(article.category)).map((article) => ({ type: article.category, slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const article = getArticleBySlug(slug); return article ? { title: article.title, description: article.excerpt } : {}; }

export default async function KitchenDetail({ params }: { params: Promise<{ type: string; slug: string }> }) {
  const { type, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.category !== type || !["cong-thuc", "video"].includes(article.category)) notFound();
  const video = article.category === "video";
  return <><article className="recipe-detail"><div className="container recipe-detail__grid"><div className="recipe-detail__copy"><Breadcrumbs items={[{ label: "Vào bếp", href: "/vao-bep" }, { label: video ? "Video" : "Công thức" }]} /><span className="eyebrow">{video ? "Video hướng dẫn" : "Công thức món ngon"}</span><h1>{article.title}</h1><p>{article.excerpt}</p><div className="recipe-meta"><span><Clock />{article.readTime}</span><span><Users />Quy mô linh hoạt</span></div></div><div className="recipe-detail__media image-wrap"><Image src={article.image} alt={article.title} fill priority sizes="(max-width: 800px) 100vw, 50vw" />{video && <button aria-label="Phát video demo"><PlayCircle /></button>}</div></div><div className="article-body recipe-body"><h2>{video ? "Nội dung video" : "Chuẩn bị nguyên liệu"}</h2><p>Nội dung này đang được dùng để mô phỏng trang chi tiết. Công thức, định lượng và video chính thức sẽ được cập nhật sau khi khách hàng duyệt cấu trúc.</p><ol><li><strong>01.</strong> Chuẩn bị sản phẩm theo quy cách phù hợp.</li><li><strong>02.</strong> Thực hiện sơ chế và bảo quản đúng điều kiện.</li><li><strong>03.</strong> Chế biến, trình bày và kiểm tra thành phẩm.</li></ol><Link className="text-link text-link--large" href="/nhan-bao-gia">Tìm sản phẩm phù hợp →</Link></div></article><InlineQuote /></>;
}

