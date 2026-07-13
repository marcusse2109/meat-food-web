import { notFound, permanentRedirect } from "next/navigation";
import { getArticles } from "@/services/content";

export function generateStaticParams() {
  return getArticles().filter((article) => ["cong-thuc", "video"].includes(article.category)).map((article) => ({ type: article.category, slug: article.slug }));
}

export default async function LegacyKitchenDetail({ params }: { params: Promise<{ type: string; slug: string }> }) {
  const { type, slug } = await params;
  if (type === "cong-thuc") permanentRedirect(`/vao-bep/cac-mon-an-ngon/${slug}`);
  if (type === "video") permanentRedirect(`/vao-bep/video-huong-dan/${slug}`);
  notFound();
}
