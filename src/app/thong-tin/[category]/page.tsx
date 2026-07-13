import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard, PageHero } from "@/components/ui";
import { getArticles } from "@/services/content";

const categoryConfig: Record<string, { label: string; description: string }> = {
  "tin-cong-ty": { label: "Tin công ty", description: "Câu chuyện, hoạt động và cập nhật từ doanh nghiệp." },
  "kien-thuc": { label: "Kiến thức", description: "Thông tin hữu ích về sản phẩm, bảo quản và vận hành." },
  "tin-tuc": { label: "Tin tức", description: "Góc nhìn và xu hướng mới trong ngành thực phẩm." },
};

export function generateStaticParams() {
  return Object.keys(categoryConfig).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const config = categoryConfig[category];
  return config ? { title: config.label, description: config.description } : {};
}

export default async function ArticleCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const config = categoryConfig[category];
  if (!config) notFound();
  const articles = getArticles().filter((article) => article.category === category);
  const image = articles[0]?.image ?? "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=85";

  return (
    <>
      <PageHero eyebrow="Thông tin" title={config.label} description={config.description} image={image} breadcrumbs={[{ label: "Thông tin", href: "/thong-tin" }, { label: config.label }]} />
      <section className="section"><div className="container">{articles.length > 0 ? <div className="article-grid">{articles.map((article) => <ArticleCard article={article} key={article.slug} />)}</div> : <div className="empty-state"><h2>Nội dung đang được cập nhật</h2><p>Danh sách bài viết sẽ được bổ sung trong giai đoạn nhập nội dung chính thức.</p></div>}</div></section>
    </>
  );
}
