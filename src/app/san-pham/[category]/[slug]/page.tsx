import type { Metadata } from "next";
import { ArrowRight, Check, Package, Snowflake, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs, ProductCard, SectionHeading } from "@/components/ui";
import { getProductBySlug, getProductCategory, getProducts, getProductsByCategory } from "@/services/content";

export function generateStaticParams() {
  return getProducts().map((product) => ({ category: product.category, slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductDetailPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category: categorySlug, slug } = await params;
  if (categorySlug === "thit-nhap-khau") permanentRedirect(`/san-pham/thit-nguyen-lieu/nhap-khau/${slug}`);
  if (categorySlug === "thit-xuat-khau") permanentRedirect(`/san-pham/thit-nguyen-lieu/xuat-khau/${slug}`);
  const product = getProductBySlug(slug);
  const category = getProductCategory(categorySlug);
  if (!product || !category || product.category !== categorySlug) notFound();
  const related = getProductsByCategory(categorySlug).filter((item) => item.slug !== slug).slice(0, 3);
  const jsonLd = { "@context": "https://schema.org", "@type": "Product", name: product.name, description: product.description, image: product.image, category: category.name };
  return (
    <>
      <section className="product-detail">
        <div className="container"><Breadcrumbs items={[{ label: "Sản phẩm", href: "/san-pham" }, { label: category.name, href: `/san-pham/${category.slug}` }, { label: product.shortName }]} /></div>
        <div className="container product-detail__grid">
          <div className="product-detail__media image-wrap"><Image src={product.image} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 50vw" /><span>Hình ảnh minh họa</span></div>
          <div className="product-detail__copy">
            <span className="eyebrow">{category.name}</span>
            <h1>{product.name}</h1>
            <p className="product-lead">{product.description}</p>
            <div className="product-specs">
              <div><Tag /><span>Nguồn gốc<strong>{product.origin}</strong></span></div>
              <div><Package /><span>Quy cách<strong>{product.packaging}</strong></span></div>
              <div><Snowflake /><span>Bảo quản<strong>{product.storage}</strong></span></div>
            </div>
            <div className="demo-warning"><Check /> Thông tin trên là dữ liệu demo và chưa phải thông số thương mại chính thức.</div>
            <Link className="button button--primary button--large" href="/nhan-bao-gia">Yêu cầu báo giá <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section className="section product-benefit-section">
        <div className="container narrow-content"><SectionHeading eyebrow="Ứng dụng gợi ý" title="Linh hoạt cho thực đơn và vận hành" description="Đội ngũ sẽ tư vấn quy cách cụ thể dựa trên món ăn, sản lượng, phương thức bảo quản và tần suất giao hàng của doanh nghiệp." /><div className="feature-row"><div><strong>01</strong><h3>Tư vấn theo món</h3><p>Chọn phần cắt và quy cách phù hợp với cách chế biến.</p></div><div><strong>02</strong><h3>Chuẩn hóa định lượng</h3><p>Hỗ trợ kiểm soát khẩu phần và dự toán chi phí.</p></div><div><strong>03</strong><h3>Kế hoạch cung ứng</h3><p>Trao đổi lịch giao nhận theo nhịp vận hành thực tế.</p></div></div></div>
      </section>
      {related.length > 0 && <section className="section related-section"><div className="container"><SectionHeading eyebrow="Có thể bạn quan tâm" title="Sản phẩm cùng danh mục" /><div className="product-grid">{related.map((item) => <ProductCard product={item} key={item.slug} />)}</div></div></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
