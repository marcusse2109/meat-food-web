import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, ProductCard, SectionHeading } from "@/components/ui";
import { productCategoryHref } from "@/lib/routes";
import { getProductCategories, getProducts } from "@/services/content";

export const metadata: Metadata = {
  title: "Sản phẩm",
  description: "Khám phá danh mục thịt nhập khẩu, xuất khẩu, Ready to Eat và Ready to Cook dành cho khách hàng B2B.",
};

export default function ProductsPage() {
  const categories = getProductCategories();
  const products = getProducts();
  return (
    <>
      <section className="listing-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Sản phẩm" }]} />
          <span className="eyebrow">Danh mục B2B</span>
          <h1>Sản phẩm phù hợp bắt đầu từ nhu cầu cụ thể</h1>
          <p>Tìm theo nhóm sản phẩm hoặc gửi yêu cầu để được tư vấn quy cách phù hợp với mô hình vận hành.</p>
        </div>
      </section>
      <section className="section category-overview">
        <div className="container category-overview__grid">
          {categories.map((category, index) => (
            <Link href={productCategoryHref(category)} className="category-overview__item" key={category.slug}>
              <div className="image-wrap"><Image src={category.image} alt={category.name} fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div><span>0{index + 1} · {category.eyebrow}</span><h2>{category.name}</h2><p>{category.description}</p><b>Khám phá danh mục <ArrowRight size={17} /></b></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section product-list-section">
        <div className="container">
          <SectionHeading eyebrow="Sản phẩm mẫu" title="Một số lựa chọn đang được giới thiệu" description="Thông tin sản phẩm là dữ liệu minh họa cho mục đích duyệt giao diện." />
          <div className="product-grid">{products.map((product) => <ProductCard product={product} key={product.slug} />)}</div>
        </div>
      </section>
    </>
  );
}
