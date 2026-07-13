import { Clock, PlayCircle, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, InlineQuote } from "@/components/ui";
import type { Article } from "@/types/content";

export function KitchenDetail({ article, video }: { article: Article; video: boolean }) {
  return (
    <>
      <article className="recipe-detail">
        <div className="container recipe-detail__grid">
          <div className="recipe-detail__copy">
            <Breadcrumbs items={[{ label: "Vào bếp", href: "/vao-bep" }, { label: video ? "Video hướng dẫn" : "Các món ăn ngon" }]} />
            <span className="eyebrow">{video ? "Video hướng dẫn" : "Công thức món ngon"}</span>
            <h1>{article.title}</h1><p>{article.excerpt}</p>
            <div className="recipe-meta"><span><Clock />{article.readTime}</span><span><Users />Quy mô linh hoạt</span></div>
          </div>
          <div className="recipe-detail__media image-wrap"><Image src={article.image} alt={article.title} fill priority sizes="(max-width: 800px) 100vw, 50vw" />{video && <button aria-label="Phát video demo"><PlayCircle /></button>}</div>
        </div>
        <div className="article-body recipe-body"><h2>{video ? "Nội dung video" : "Chuẩn bị nguyên liệu"}</h2><p>Nội dung này đang được dùng để mô phỏng trang chi tiết. Công thức, định lượng và video chính thức sẽ được cập nhật sau khi khách hàng duyệt cấu trúc.</p><ol><li><strong>01.</strong> Chuẩn bị sản phẩm theo quy cách phù hợp.</li><li><strong>02.</strong> Thực hiện sơ chế và bảo quản đúng điều kiện.</li><li><strong>03.</strong> Chế biến, trình bày và kiểm tra thành phẩm.</li></ol><Link className="text-link text-link--large" href="/nhan-bao-gia">Tìm sản phẩm phù hợp →</Link></div>
      </article>
      <InlineQuote />
    </>
  );
}
