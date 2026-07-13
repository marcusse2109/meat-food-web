import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, SectionHeading } from "@/components/ui";
import { getSolutions } from "@/services/content";

export const metadata: Metadata = { title: "Giải pháp B2B", description: "Giải pháp cung ứng thực phẩm cho HoReCa, siêu thị và đại lý." };

export default function SolutionsPage() {
  const solutions = getSolutions();
  return <><section className="listing-hero"><div className="container"><Breadcrumbs items={[{ label: "Giải pháp" }]} /><span className="eyebrow">Giải pháp theo kênh</span><h1>Mỗi mô hình cần một cách tiếp cận khác nhau</h1><p>Khám phá hướng tư vấn được xây dựng riêng cho HoReCa, bán lẻ và đối tác phân phối.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="Ba nhóm khách hàng" title="Chọn giải pháp phù hợp với doanh nghiệp" /><div className="solution-list">{solutions.map((solution, index) => <Link href={`/giai-phap/${solution.slug}`} className="solution-list__item" key={solution.slug}><div className="image-wrap"><Image src={solution.image} alt={solution.name} fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div><span>0{index + 1}</span><h2>{solution.name}</h2><h3>{solution.subtitle}</h3><p>{solution.description}</p><b>Xem giải pháp <ArrowRight size={18} /></b></div></Link>)}</div></div></section></>;
}

