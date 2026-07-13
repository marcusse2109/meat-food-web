import type { Metadata } from "next";
import { PlayCircle } from "lucide-react";
import { ArticleCard, PageHero } from "@/components/ui";
import { getArticles } from "@/services/content";

export const metadata: Metadata = { title: "Video hướng dẫn", description: "Danh sách video hướng dẫn sơ chế và chế biến thực phẩm." };

export default function VideoListPage() {
  const articles = getArticles().filter((article) => article.category === "video");
  const image = articles[0]?.image ?? "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=85";
  return <><PageHero eyebrow="Vào bếp" title="Video hướng dẫn" description="Nội dung trực quan hỗ trợ đội ngũ bếp trong quá trình sơ chế và chế biến." image={image} breadcrumbs={[{ label: "Vào bếp", href: "/vao-bep" }, { label: "Video hướng dẫn" }]} /><section className="section video-section"><div className="container">{articles.length > 0 ? <div className="article-grid">{articles.map((article) => <div className="video-card" key={article.slug}><PlayCircle /><ArticleCard article={article} /></div>)}</div> : <div className="empty-state"><h2>Video đang được cập nhật</h2></div>}</div></section></>;
}
