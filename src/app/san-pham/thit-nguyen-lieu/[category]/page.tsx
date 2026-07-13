import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InlineQuote, PageHero, ProductCard } from "@/components/ui";
import { getProductCategory, getProductsByCategory } from "@/services/content";

const categoryMap: Record<string, string> = {
  "nhap-khau": "thit-nhap-khau",
  "xuat-khau": "thit-xuat-khau",
};

export function generateStaticParams() {
  return Object.keys(categoryMap).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: routeCategory } = await params;
  const category = getProductCategory(categoryMap[routeCategory]);
  return category ? { title: `${category.name} — Thịt nguyên liệu`, description: category.description } : {};
}

export default async function RawMeatCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: routeCategory } = await params;
  const dataCategory = categoryMap[routeCategory];
  const category = getProductCategory(dataCategory);
  if (!category) notFound();
  const products = getProductsByCategory(dataCategory);

  return (
    <>
      <PageHero eyebrow="Thịt nguyên liệu" title={category.name} description={category.description} image={category.image} breadcrumbs={[{ label: "Sản phẩm", href: "/san-pham" }, { label: "Thịt nguyên liệu" }, { label: category.name }]} />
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
