import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { productCategories, siteConfig, solutions } from "@/data/site";
import { productCategoryHref } from "@/lib/routes";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-cta">
        <div>
          <span className="eyebrow eyebrow--light">Bắt đầu một cuộc trao đổi</span>
          <h2>Bạn đang tìm nguồn hàng phù hợp cho doanh nghiệp?</h2>
        </div>
        <Link className="button button--cream" href="/nhan-bao-gia">
          Trao đổi cùng chúng tôi <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <BrandMark inverse />
          <p>
            Giải pháp thịt và thực phẩm dành cho HoReCa, siêu thị và đối tác phân phối.
          </p>
          <span className="demo-label">NỘI DUNG DEMO</span>
        </div>
        <div>
          <h3>Sản phẩm</h3>
          {productCategories.map((category) => (
            <Link href={productCategoryHref(category)} key={category.slug}>
              {category.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Giải pháp</h3>
          {solutions.map((solution) => (
            <Link href={`/giai-phap/${solution.slug}`} key={solution.slug}>
              {solution.name}
            </Link>
          ))}
          <Link href="/tuyen-dung">Tuyển dụng</Link>
        </div>
        <div className="footer-contact">
          <h3>Liên hệ</h3>
          <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}><Phone size={16} />{siteConfig.phone}</a>
          <a href={`mailto:${siteConfig.email}`}><Mail size={16} />{siteConfig.email}</a>
          <p><MapPin size={16} />{siteConfig.address}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Mộc Việt Foods. Giao diện MVP.</p>
        <div><Link href="/">Chính sách bảo mật</Link><Link href="/">Điều khoản sử dụng</Link></div>
      </div>
    </footer>
  );
}
