import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InlineQuote, PageHero, SectionHeading } from "@/components/ui";
import { getMarketingPage } from "@/services/content";

const pageMap: Record<string, string> = {
  "tong-quan-cong-ty": "gioi-thieu",
  "tai-sao-chon-chung-toi": "tai-sao-chon-chung-toi",
  "doi-tac-thuong-hieu": "doi-tac-thuong-hieu",
  "chung-nhan": "chung-nhan",
};

export function generateStaticParams() {
  return Object.keys(pageMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getMarketingPage(pageMap[slug]);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function AboutDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getMarketingPage(pageMap[slug]);
  if (!page) notFound();

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} image={page.image} breadcrumbs={[{ label: "Giới thiệu" }, { label: page.eyebrow }]} />
      <section className="section">
        <div className="container">
          <SectionHeading align="center" eyebrow="Những giá trị cốt lõi" title="Nền tảng cho mối quan hệ hợp tác dài hạn" />
          <div className="highlight-grid">
            {page.highlights.map((item, index) => (
              <article className="highlight-card" key={item.title}><span>0{index + 1}</span><CheckCircle2 /><h2>{item.title}</h2><p>{item.description}</p></article>
            ))}
          </div>
          <div className="center-link"><Link className="text-link text-link--large" href="/nhan-bao-gia">Trao đổi nhu cầu hợp tác <ArrowRight size={19} /></Link></div>
        </div>
      </section>
      <InlineQuote />
    </>
  );
}
