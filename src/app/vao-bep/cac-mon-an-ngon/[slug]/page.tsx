import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KitchenDetail } from "@/components/kitchen-detail";
import { getArticleBySlug, getArticles } from "@/services/content";

export function generateStaticParams() { return getArticles().filter((article) => article.category === "cong-thuc").map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const article = getArticleBySlug(slug); return article ? { title: article.title, description: article.excerpt } : {}; }
export default async function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const article = getArticleBySlug(slug); if (!article || article.category !== "cong-thuc") notFound(); return <KitchenDetail article={article} video={false} />; }
