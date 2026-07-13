"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, siteConfig } from "@/data/site";
import { BrandMark } from "@/components/brand-mark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p>Nội dung minh họa · Phiên bản trình bày giao diện</p>
          <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>
            <Phone size={14} aria-hidden="true" /> {siteConfig.phone}
          </a>
        </div>
      </div>
      <div className="container header-main">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link className={active ? "is-active" : undefined} href={item.href} key={item.href}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link className="button button--primary header-quote" href="/nhan-bao-gia">
          Nhận báo giá
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`}>
        <nav className="container" aria-label="Điều hướng di động">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="button button--primary" href="/nhan-bao-gia" onClick={() => setOpen(false)}>
            Nhận tư vấn & báo giá
          </Link>
        </nav>
      </div>
    </header>
  );
}
