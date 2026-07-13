import type { Metadata } from "next";
import { ArticleCard, PageHero } from "@/components/ui";
import { getArticles } from "@/services/content";

export const metadata: Metadata = { title: "Các món ăn ngon", description: "Danh sách công thức món ăn và gợi ý ứng dụng sản phẩm." };

export default function RecipeListPage() {
  const articles = getArticles().filter((article) => article.category === "cong-thuc");
  const image = articles[0]?.image ?? "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85";
  return <><PageHero eyebrow="Vào bếp" title="Các món ăn ngon" description="Công thức và gợi ý ứng dụng sản phẩm dành cho bếp chuyên nghiệp." image={image} breadcrumbs={[{ label: "Vào bếp", href: "/vao-bep" }, { label: "Các món ăn ngon" }]} /><section className="section"><div className="container">{articles.length > 0 ? <div className="article-grid">{articles.map((article) => <ArticleCard article={article} key={article.slug} />)}</div> : <div className="empty-state"><h2>Công thức đang được cập nhật</h2></div>}</div></section></>;
}
