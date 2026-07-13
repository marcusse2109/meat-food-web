import { ArrowRight, Award, CheckCircle2, ClipboardCheck, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui";
import { solutions } from "@/data/site";

const demoPartners = ["MELTIQUE", "EXCEL", "AUSMEAT", "GLOBAL MEAT", "FOOD SERVICE"];

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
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
            <h1 id="home-title">Nguồn hàng phù hợp.<br /><em>Vận hành an tâm.</em></h1>
            <p>
              Đồng hành cùng HoReCa, siêu thị và đại lý với danh mục thịt, thực phẩm tiện lợi và giải pháp cung ứng linh hoạt.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary button--large" href="/san-pham">Khám phá sản phẩm <ArrowRight size={19} /></Link>
              <Link className="button button--ghost-light button--large" href="/nhan-bao-gia">Nhận tư vấn & báo giá</Link>
            </div>
          </div>
          <div className="hero-proof">
            <div><ShieldCheck /><span><strong>Nguồn hàng</strong>Thông tin rõ ràng</span></div>
            <div><ClipboardCheck /><span><strong>Quy cách</strong>Tư vấn theo nhu cầu</span></div>
            <div><Award /><span><strong>Đồng hành</strong>Hỗ trợ xuyên suốt</span></div>
          </div>
        </div>
        <div className="hero-scroll">Khám phá <span /></div>
      </section>

      <section className="partner-section" aria-labelledby="partner-title">
        <div className="container partner-section__inner">
          <div>
            <span className="eyebrow" id="partner-title">Đối tác & thương hiệu</span>
            <p>Vị trí logo minh họa, sẽ thay bằng danh sách đã xác minh.</p>
          </div>
          <div className="partner-logos">
            {demoPartners.map((partner) => <span key={partner}>{partner}<small>DEMO</small></span>)}
          </div>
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
              eyebrow="Giới thiệu tổng quan"
              title="Không chỉ giao sản phẩm, chúng tôi cùng giải bài toán vận hành"
              description="Từ lựa chọn danh mục, quy cách đóng gói đến kế hoạch giao nhận, mỗi đề xuất đều bắt đầu bằng việc hiểu mô hình kinh doanh của đối tác."
            />
            <div className="check-list">
              <p><CheckCircle2 /> Danh mục phù hợp từng phân khúc và kênh bán</p>
              <p><CheckCircle2 /> Tư vấn quy cách, định lượng theo nhu cầu</p>
              <p><CheckCircle2 /> Một đầu mối hỗ trợ xuyên suốt quá trình hợp tác</p>
            </div>
            <Link className="text-link text-link--large" href="/gioi-thieu/tong-quan-cong-ty">Tìm hiểu về chúng tôi <ArrowRight size={19} /></Link>
          </div>
        </div>
      </section>

      <section className="section solutions-section">
        <div className="container">
          <SectionHeading align="center" eyebrow="Dịch vụ & giải pháp" title="Thấu hiểu khác biệt để tư vấn đúng nhu cầu" description="Ba hướng giải pháp chính cho nhà hàng, hệ thống bán lẻ và đối tác phân phối." />
          <div className="solution-cards">
            {solutions.map((solution) => (
              <Link className="solution-card" href={`/giai-phap/${solution.slug}`} key={solution.slug}>
                <div className="solution-card__media image-wrap"><Image src={solution.image} alt={solution.name} fill sizes="(max-width: 800px) 100vw, 33vw" /></div>
                <div className="solution-card__body"><span>{solution.subtitle}</span><h2>{solution.name}</h2><p>{solution.description}</p><b>Tìm hiểu giải pháp <ArrowRight size={17} /></b></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="quality-section">
        <div className="container quality-grid">
          <div className="quality-copy">
            <span className="eyebrow">Chứng nhận & kiểm định</span>
            <h2>Niềm tin bắt đầu từ những thông tin có thể kiểm chứng</h2>
            <p>Khu vực dành cho VSATTP, kiểm định và chứng nhận. Hồ sơ thật chỉ được công bố sau khi doanh nghiệp cung cấp và xác minh.</p>
            <div className="quality-points"><span><ShieldCheck /> Hồ sơ rõ ràng</span><span><ClipboardCheck /> Quy trình nhất quán</span></div>
            <Link className="text-link text-link--large" href="/gioi-thieu/chung-nhan">Xem khu vực chứng nhận <ArrowRight size={19} /></Link>
          </div>
          <div className="quality-seal"><div><Award /><strong>DEMO</strong><span>Vị trí hiển thị<br />chứng nhận</span></div></div>
        </div>
      </section>

      <section className="home-quote">
        <div className="container home-quote__inner">
          <div className="home-quote__copy"><span className="eyebrow eyebrow--light">CTA · Dành cho khách hàng B2B</span><h2>Kể chúng tôi nghe nhu cầu của bạn</h2><p>Chọn nhóm sản phẩm, sản lượng và khu vực giao hàng. Đội ngũ sẽ đề xuất bước tiếp theo phù hợp.</p></div>
          <div className="home-quote__actions"><Link className="button button--cream button--large" href="/nhan-bao-gia">Nhận báo giá <ArrowRight size={18} /></Link><Link className="contact-link" href="/lien-he">Hoặc liên hệ trực tiếp</Link></div>
        </div>
      </section>
    </>
  );
}
