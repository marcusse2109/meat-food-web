import type { Metadata } from "next";
import { ArrowRight, BriefcaseBusiness, HeartHandshake, Sprout } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Tuyển dụng", description: "Cơ hội nghề nghiệp tại Mộc Việt Foods — nội dung demo." };

export default function CareersPage() {
  return <><section className="careers-hero"><div className="container"><Breadcrumbs items={[{ label: "Tuyển dụng" }]} /><span className="eyebrow eyebrow--light">Cùng nhau phát triển</span><h1>Xây sự nghiệp từ những giá trị tốt lành</h1><p>Trang tuyển dụng mẫu thể hiện văn hóa, phúc lợi và danh sách vị trí đang mở.</p><Link className="button button--cream" href="#vi-tri">Xem vị trí tuyển dụng <ArrowRight size={18} /></Link></div></section><section className="section"><div className="container"><SectionHeading align="center" eyebrow="Môi trường làm việc" title="Nơi mỗi đóng góp đều được trân trọng" /><div className="culture-grid"><div><Sprout /><h3>Luôn học hỏi</h3><p>Khuyến khích thử nghiệm và cải tiến trong công việc.</p></div><div><HeartHandshake /><h3>Cùng đồng hành</h3><p>Phối hợp minh bạch và hỗ trợ nhau hướng tới mục tiêu chung.</p></div><div><BriefcaseBusiness /><h3>Trao quyền</h3><p>Rõ trách nhiệm, chủ động quyết định và ghi nhận kết quả.</p></div></div></div></section><section className="section jobs-section" id="vi-tri"><div className="container"><SectionHeading eyebrow="Vị trí đang mở" title="Cơ hội dành cho bạn" description="Danh sách dưới đây là nội dung demo." /><div className="job-list">{["Chuyên viên kinh doanh HoReCa", "Nhân viên thu mua thực phẩm", "Điều phối kho vận"].map((job, index) => <div key={job}><span>0{index + 1}</span><div><h3>{job}</h3><p>TP. Hồ Chí Minh · Toàn thời gian</p></div><Link href="/lien-he">Ứng tuyển <ArrowRight size={18} /></Link></div>)}</div></div></section></>;
}

