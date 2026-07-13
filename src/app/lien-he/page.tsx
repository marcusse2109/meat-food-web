import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";
import { QuoteForm } from "@/components/quote-form";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "Liên hệ", description: "Liên hệ Mộc Việt Foods để trao đổi nhu cầu hợp tác và sản phẩm." };

export default function ContactPage() {
  return <><section className="contact-hero"><div className="container"><Breadcrumbs items={[{ label: "Liên hệ" }]} /><span className="eyebrow">Kết nối cùng chúng tôi</span><h1>Một cuộc trao đổi có thể mở ra giải pháp phù hợp</h1><p>Liên hệ trực tiếp hoặc để lại thông tin để đội ngũ tư vấn theo nhu cầu doanh nghiệp.</p></div></section><section className="section contact-section"><div className="container contact-grid"><div className="contact-info"><h2>Thông tin liên hệ</h2><p>Thông tin dưới đây là dữ liệu trình bày giao diện và sẽ được thay thế khi có nội dung chính thức.</p><a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}><Phone /><span><small>Hotline</small><strong>{siteConfig.phone}</strong></span></a><a href={`mailto:${siteConfig.email}`}><Mail /><span><small>Email</small><strong>{siteConfig.email}</strong></span></a><div><MapPin /><span><small>Văn phòng demo</small><strong>{siteConfig.address}</strong></span></div><div className="map-placeholder"><MapPin /><strong>Vị trí bản đồ</strong><span>Sẽ tích hợp Google Maps sau khi xác nhận địa chỉ.</span></div></div><div className="contact-form-card"><h2>Gửi yêu cầu nhanh</h2><QuoteForm compact /></div></div></section></>;
}

