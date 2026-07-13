import {
  ArrowRight,
  Award,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Snowflake,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard, ProductCard, SectionHeading } from "@/components/ui";
import { articles, productCategories, solutions } from "@/data/site";
import { getFeaturedProducts } from "@/services/content";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <section className="home-hero">
        <Image
          className="home-hero__image"
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2200&q=90"
          alt="Món thịt được trình bày trong bếp chuyên nghiệp"
          fill
          priority
          sizes="100vw"
        />
        <div className="home-hero__overlay" />
        <div className="container home-hero__inner">
          <div className="home-hero__copy">
            <span className="hero-kicker"><Leaf size={16} /> Giải pháp thực phẩm cho doanh nghiệp</span>
            <h1>Nguồn hàng phù hợp.<br /><em>Vận hành an tâm.</em></h1>
            <p>
              Đồng hành cùng HoReCa, siêu thị và đại lý với danh mục thịt, thực phẩm tiện lợi và giải pháp cung ứng linh hoạt.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary button--large" href="/san-pham">Khám phá sản phẩm <ArrowRight size={19} /></Link>
              <Link className="button button--ghost-light button--large" href="/nhan-bao-gia">Nhận tư vấn & báo giá</Link>
            </div>
          </div>
          <div className="hero-proof">
            <div><PackageCheck /><span><strong>04 nhóm</strong>Sản phẩm linh hoạt</span></div>
            <div><Handshake /><span><strong>03 kênh</strong>Giải pháp B2B</span></div>
            <div><ClipboardCheck /><span><strong>01 đầu mối</strong>Tư vấn xuyên suốt</span></div>
          </div>
        </div>
        <div className="hero-scroll">Khám phá <span /></div>
      </section>

      <section className="trust-strip" aria-label="Các giá trị nổi bật">
        <div className="container trust-strip__inner">
          <p>Giải pháp được thiết kế xoay quanh</p>
          <div><ShieldCheck /> Thông tin rõ ràng</div>
          <div><Snowflake /> Chuỗi lạnh phù hợp</div>
          <div><Truck /> Giao nhận linh hoạt</div>
          <div><Award /> Đồng hành dài hạn</div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container split-layout">
          <div className="about-media">
            <div className="image-wrap about-media__main">
              <Image src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85" alt="Đội ngũ trong gian bếp chuyên nghiệp" fill sizes="(max-width: 800px) 100vw, 50vw" />
            </div>
            <div className="about-badge"><Leaf /><strong>Từ nhu cầu thật</strong><span>đến giải pháp phù hợp</span></div>
          </div>
          <div className="about-copy">
            <SectionHeading
              eyebrow="Về Mộc Việt Foods"
              title="Không chỉ giao sản phẩm, chúng tôi cùng giải bài toán vận hành"
              description="Từ lựa chọn danh mục, quy cách đóng gói đến kế hoạch giao nhận, mỗi đề xuất đều bắt đầu bằng việc hiểu mô hình kinh doanh của đối tác."
            />
            <div className="check-list">
              <p><CheckCircle2 /> Danh mục phù hợp từng phân khúc và kênh bán</p>
              <p><CheckCircle2 /> Tư vấn quy cách, định lượng theo nhu cầu</p>
              <p><CheckCircle2 /> Một đầu mối hỗ trợ xuyên suốt quá trình hợp tác</p>
            </div>
            <Link className="text-link text-link--large" href="/gioi-thieu">Tìm hiểu về chúng tôi <ArrowRight size={19} /></Link>
          </div>
        </div>
      </section>

      <section className="section category-section">
        <div className="container">
          <div className="heading-row">
            <SectionHeading eyebrow="Danh mục sản phẩm" title="Đa dạng lựa chọn cho từng mô hình kinh doanh" description="Dữ liệu hiện tại là nội dung minh họa và có thể thay thế hoàn toàn từ CMS ở giai đoạn tiếp theo." />
            <Link className="text-link" href="/san-pham">Xem tất cả <ArrowRight size={18} /></Link>
          </div>
          <div className="category-grid">
            {productCategories.map((category, index) => (
              <Link className="category-card" href={`/san-pham/${category.slug}`} key={category.slug}>
                <Image src={category.image} alt={category.name} fill sizes="(max-width: 700px) 100vw, 50vw" />
                <span className="category-card__number">0{index + 1}</span>
                <div className="category-card__overlay" />
                <div className="category-card__body">
                  <p>{category.eyebrow}</p>
                  <h3>{category.name}</h3>
                  <span>Khám phá <ArrowRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section product-section">
        <div className="container">
          <SectionHeading align="center" eyebrow="Sản phẩm nổi bật" title="Gợi ý cho nhu cầu vận hành chuyên nghiệp" description="Danh mục demo được xây dựng để khách hàng hình dung cách sản phẩm hiển thị và chuyển đổi sang yêu cầu báo giá." />
          <div className="product-grid">
            {featuredProducts.slice(0, 3).map((product) => <ProductCard product={product} key={product.slug} />)}
          </div>
          <div className="section-action"><Link className="button button--outline" href="/san-pham">Xem toàn bộ sản phẩm <ArrowRight size={18} /></Link></div>
        </div>
      </section>

      <section className="supply-section">
        <div className="container supply-grid">
          <div className="supply-copy">
            <span className="eyebrow eyebrow--light">Tại sao chọn chúng tôi</span>
            <h2>Một hành trình rõ ràng từ lựa chọn đến giao nhận</h2>
            <p>Quy trình minh họa cho cách doanh nghiệp tạo sự nhất quán và chủ động trong chuỗi cung ứng.</p>
            <Link className="button button--cream" href="/tai-sao-chon-chung-toi">Khám phá năng lực <ArrowRight size={18} /></Link>
          </div>
          <div className="supply-steps">
            {[
              [Boxes, "01", "Tìm nguồn", "Lựa chọn danh mục theo yêu cầu."],
              [ClipboardCheck, "02", "Kiểm soát", "Đối chiếu quy cách và hồ sơ."],
              [Snowflake, "03", "Bảo quản", "Duy trì điều kiện chuỗi lạnh."],
              [Truck, "04", "Phân phối", "Lên kế hoạch giao nhận linh hoạt."],
            ].map(([Icon, number, title, text]) => {
              const StepIcon = Icon as typeof Boxes;
              return <div className="supply-step" key={String(number)}><StepIcon /><span>{String(number)}</span><h3>{String(title)}</h3><p>{String(text)}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section className="section solutions-section">
        <div className="container">
          <SectionHeading align="center" eyebrow="Giải pháp theo kênh" title="Thấu hiểu khác biệt để tư vấn đúng nhu cầu" />
          <div className="solution-cards">
            {solutions.map((solution) => (
              <Link className="solution-card" href={`/giai-phap/${solution.slug}`} key={solution.slug}>
                <div className="solution-card__media image-wrap"><Image src={solution.image} alt={solution.name} fill sizes="(max-width: 800px) 100vw, 33vw" /></div>
                <div className="solution-card__body"><span>{solution.subtitle}</span><h3>{solution.name}</h3><p>{solution.description}</p><b>Tìm hiểu giải pháp <ArrowRight size={17} /></b></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="quality-section">
        <div className="container quality-grid">
          <div className="quality-copy">
            <span className="eyebrow">Chất lượng & minh bạch</span>
            <h2>Niềm tin bắt đầu từ những thông tin có thể kiểm chứng</h2>
            <p>Chứng nhận và số liệu thật sẽ chỉ được công bố sau khi doanh nghiệp cung cấp và xác minh hồ sơ.</p>
            <div className="quality-points"><span><ShieldCheck /> Hồ sơ rõ ràng</span><span><ClipboardCheck /> Quy trình nhất quán</span></div>
            <Link className="text-link text-link--large" href="/chung-nhan">Xem khu vực chứng nhận <ArrowRight size={19} /></Link>
          </div>
          <div className="quality-seal"><div><Award /><strong>DEMO</strong><span>Vị trí hiển thị<br />chứng nhận</span></div></div>
        </div>
      </section>

      <section className="section insight-section">
        <div className="container">
          <div className="heading-row"><SectionHeading eyebrow="Góc kiến thức" title="Thông tin hữu ích cho ngành thực phẩm" /><Link className="text-link" href="/thong-tin">Xem tất cả <ArrowRight size={18} /></Link></div>
          <div className="article-grid">{articles.slice(0, 3).map((article) => <ArticleCard article={article} key={article.slug} />)}</div>
        </div>
      </section>

      <section className="home-quote">
        <div className="container home-quote__inner">
          <div className="home-quote__copy"><span className="eyebrow eyebrow--light">Dành cho khách hàng B2B</span><h2>Kể chúng tôi nghe nhu cầu của bạn</h2><p>Chọn nhóm sản phẩm, sản lượng và khu vực giao hàng. Đội ngũ sẽ đề xuất bước tiếp theo phù hợp.</p></div>
          <div className="home-quote__actions"><Link className="button button--cream button--large" href="/nhan-bao-gia">Nhận báo giá <ArrowRight size={18} /></Link><Link className="contact-link" href="/lien-he">Hoặc liên hệ trực tiếp</Link></div>
        </div>
      </section>
    </>
  );
}

