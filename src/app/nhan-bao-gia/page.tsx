import type { Metadata } from "next";
import { CheckCircle2, Clock3, MessageSquareText, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = { title: "Nhận báo giá", description: "Gửi nhu cầu sản phẩm và nhận tư vấn giải pháp thực phẩm B2B." };

export default function QuotePage() {
  return <section className="quote-page"><div className="container"><Breadcrumbs items={[{ label: "Nhận báo giá" }]} /><div className="quote-page__grid"><div className="quote-page__copy"><span className="eyebrow eyebrow--light">Tư vấn B2B</span><h1>Cho chúng tôi biết nhu cầu của doanh nghiệp</h1><p>Thông tin càng cụ thể, phương án tư vấn về danh mục, quy cách và kế hoạch cung ứng càng sát với thực tế.</p><div className="quote-benefits"><div><MessageSquareText /><span><strong>Trao đổi nhu cầu</strong>Mô hình, sản lượng và khu vực.</span></div><div><ShieldCheck /><span><strong>Bảo mật thông tin</strong>Chỉ dùng cho mục đích tư vấn.</span></div><div><Clock3 /><span><strong>Phản hồi rõ ràng</strong>Thống nhất bước tiếp theo phù hợp.</span></div></div><div className="demo-warning demo-warning--dark"><CheckCircle2 /> MVP hiện chỉ mô phỏng trải nghiệm và không gửi dữ liệu.</div></div><div className="quote-page__form"><h2>Yêu cầu tư vấn & báo giá</h2><p>Vui lòng điền các trường có dấu *</p><QuoteForm /></div></div></div></section>;
}

