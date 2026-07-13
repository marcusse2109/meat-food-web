import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { InlineQuote, PageHero, ProductCard } from "@/components/ui";
import { getProductCategories, getProductCategory, getProductsByCategory } from "@/services/content";

export function generateStaticParams() {
  return getProductCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  return category ? { title: category.name, description: category.description } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  if (slug === "thit-nhap-khau") permanentRedirect("/san-pham/thit-nguyen-lieu/nhap-khau");
  if (slug === "thit-xuat-khau") permanentRedirect("/san-pham/thit-nguyen-lieu/xuat-khau");
  const category = getProductCategory(slug);
  if (!category) notFound();
  const products = getProductsByCategory(slug);
  return (
    <>
      <PageHero eyebrow={category.eyebrow} title={category.name} description={category.description} image={category.image} breadcrumbs={[{ label: "Sản phẩm", href: "/san-pham" }, { label: category.name }]} />
      <section className="section">
        <div className="container">
          <div className="filter-row"><p><strong>{products.length}</strong> sản phẩm minh họa</p><Link href="/nhan-bao-gia">Không thấy sản phẩm phù hợp? Gửi nhu cầu →</Link></div>
          {products.length > 0 ? <div className="product-grid">{products.map((product) => <ProductCard product={product} key={product.slug} />)}</div> : <div className="empty-state"><h2>Danh mục đang được cập nhật</h2><p>Liên hệ để nhận danh mục phù hợp với nhu cầu của bạn.</p></div>}
        </div>
      </section>
      <InlineQuote />
    </>
  );
}
