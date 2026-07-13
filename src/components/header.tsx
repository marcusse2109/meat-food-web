"use client";

import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { navItems, siteConfig } from "@/data/site";
import type { NavigationItem } from "@/types/content";

function itemIsActive(item: NavigationItem, pathname: string): boolean {
  if (item.href === "/") return pathname === "/";
  if (item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`))) return true;
  return item.children?.some((child) => itemIsActive(child, pathname)) ?? false;
}

function menuId(label: string) {
  return `menu-${label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")}`;
}

function MegaMenu({ item, onNavigate }: { item: NavigationItem; onNavigate: () => void }) {
  return (
    <div className="mega-menu" id={menuId(item.label)}>
      <div className="container mega-menu__inner">
        <div className="mega-menu__intro">
          <span>Khám phá {item.label}</span>
          <h2>{item.label}</h2>
          <p>{item.description}</p>
          <Link href="/nhan-bao-gia" onClick={onNavigate}>
            Nhận tư vấn B2B <ArrowRight size={17} />
          </Link>
        </div>
        <div className={`mega-menu__groups mega-menu__groups--${Math.min(item.children?.length ?? 1, 4)}`}>
          {item.children?.map((child, index) => (
            <div className="mega-menu__group" key={child.label}>
              <span>0{index + 1}</span>
              {child.href ? (
                <Link className="mega-menu__heading" href={child.href} onClick={onNavigate}>
                  {child.label} <ArrowRight size={16} />
                </Link>
              ) : (
                <h3>{child.label}</h3>
              )}
              {child.children && (
                <div className="mega-menu__links">
                  {child.children.map((grandchild) => (
                    <Link href={grandchild.href ?? "#"} key={grandchild.label} onClick={onNavigate}>
                      {grandchild.label} <ArrowRight size={15} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenuItem({
  item,
  depth = 1,
  expanded,
  toggle,
  close,
}: {
  item: NavigationItem;
  depth?: number;
  expanded: Set<string>;
  toggle: (key: string) => void;
  close: () => void;
}) {
  const key = `${depth}-${item.label}`;
  const isOpen = expanded.has(key);

  if (!item.children) {
    return (
      <Link className={`mobile-nav__link mobile-nav__link--level-${depth}`} href={item.href ?? "/"} onClick={close}>
        {item.label} <ArrowRight size={15} />
      </Link>
    );
  }

  return (
    <div className={`mobile-nav__group mobile-nav__group--level-${depth}`}>
      <button type="button" aria-expanded={isOpen} onClick={() => toggle(key)}>
        {item.label} <ChevronDown size={17} />
      </button>
      <div className={`mobile-nav__children${isOpen ? " is-open" : ""}`}>
        {item.children.map((child) => (
          <MobileMenuItem item={child} depth={depth + 1} expanded={expanded} toggle={toggle} close={close} key={child.label} />
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<Set<string>>(new Set());

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  function closeNavigation() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function toggleMobile(key: string) {
    setExpandedMobile((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  return (
    <header className="site-header" ref={headerRef}>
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
            const active = itemIsActive(item, pathname);
            if (!item.children) {
              return (
                <Link className={`desktop-nav__link${active ? " is-active" : ""}`} href={item.href ?? "/"} key={item.label} onClick={closeNavigation}>
                  {item.label}
                </Link>
              );
            }

            const isOpen = openMenu === item.label;
            return (
              <div className={`desktop-nav__item${isOpen ? " is-open" : ""}`} key={item.label} onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}>
                <button
                  className={`desktop-nav__button${active ? " is-active" : ""}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId(item.label)}
                  onClick={() => setOpenMenu(isOpen ? null : item.label)}
                  onFocus={() => setOpenMenu(item.label)}
                >
                  {item.label} <ChevronDown size={14} />
                </button>
                <MegaMenu item={item} onNavigate={closeNavigation} />
              </div>
            );
          })}
        </nav>
        <Link className="button button--primary header-quote" href="/nhan-bao-gia" onClick={closeNavigation}>
          Nhận báo giá
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${mobileOpen ? " is-open" : ""}`}>
        <nav className="container mobile-nav" aria-label="Điều hướng di động">
          {navItems.map((item) => (
            <MobileMenuItem item={item} expanded={expandedMobile} toggle={toggleMobile} close={closeNavigation} key={item.label} />
          ))}
          <Link className="button button--primary" href="/nhan-bao-gia" onClick={closeNavigation}>
            Nhận tư vấn & báo giá
          </Link>
        </nav>
      </div>
    </header>
  );
}
