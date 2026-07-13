import type { Metadata } from "next";
import { PlayCircle } from "lucide-react";
import { ArticleCard, Breadcrumbs, SectionHeading } from "@/components/ui";
import { getArticles } from "@/services/content";

export const metadata: Metadata = { title: "Vào bếp", description: "Công thức món ăn và video hướng dẫn dành cho bếp chuyên nghiệp." };

export default function KitchenPage() {
  const recipes = getArticles().filter((article) => article.category === "cong-thuc");
  const videos = getArticles().filter((article) => article.category === "video");
  return <><section className="kitchen-hero"><div className="container"><Breadcrumbs items={[{ label: "Vào bếp" }]} /><span className="eyebrow eyebrow--light">Cảm hứng & ứng dụng</span><h1>Từ nguyên liệu tốt đến món ăn trọn vị</h1><p>Khám phá công thức và hướng dẫn minh họa để hình dung tiềm năng ứng dụng của từng nhóm sản phẩm.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="Công thức gợi ý" title="Món ngon dễ chuẩn hóa" description="Nội dung chữ và hình ảnh được tổ chức để hỗ trợ SEO ở giai đoạn website chính thức." /><div className="article-grid">{recipes.map((article) => <ArticleCard article={article} hrefBase="/vao-bep" key={article.slug} />)}</div></div></section><section className="section video-section"><div className="container"><SectionHeading eyebrow="Video hướng dẫn" title="Thao tác trực quan cho đội ngũ bếp" /><div className="article-grid">{videos.map((article) => <div className="video-card" key={article.slug}><PlayCircle /><ArticleCard article={article} hrefBase="/vao-bep" /></div>)}</div></div></section></>;
}

