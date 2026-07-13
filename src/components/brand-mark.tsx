import Link from "next/link";

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand-mark${inverse ? " brand-mark--inverse" : ""}`} href="/" aria-label="Mộc Việt Foods — Trang chủ">
      <span className="brand-mark__symbol" aria-hidden="true">
        <span />
      </span>
      <span className="brand-mark__text">
        <strong>MỘC VIỆT</strong>
        <small>FOODS · DEMO</small>
      </span>
    </Link>
  );
}

