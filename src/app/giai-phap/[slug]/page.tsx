import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { InlineQuote, PageHero, SectionHeading } from "@/components/ui";
import { getSolutionBySlug, getSolutions } from "@/services/content";

export function generateStaticParams() { return getSolutions().map((solution) => ({ slug: solution.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const solution = getSolutionBySlug(slug); return solution ? { title: solution.name, description: solution.description } : {}; }

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();
  return <><PageHero eyebrow="Giải pháp B2B" title={solution.name} description={solution.description} image={solution.image} breadcrumbs={[{ label: "Giải pháp", href: "/giai-phap" }, { label: solution.name }]} /><section className="section"><div className="container solution-detail"><SectionHeading eyebrow="Đồng hành đúng trọng tâm" title={solution.subtitle} description="Quy trình dưới đây là định hướng demo và sẽ được điều chỉnh theo năng lực thực tế của doanh nghiệp." /><div className="benefit-grid">{solution.benefits.map((benefit, index) => <div key={benefit}><span>0{index + 1}</span><CheckCircle2 /><h3>{benefit}</h3><p>Trao đổi trực tiếp để xác định yêu cầu, thông số và cách triển khai phù hợp.</p></div>)}</div></div></section><InlineQuote /></>;
}
