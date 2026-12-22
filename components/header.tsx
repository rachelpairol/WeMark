"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, Menu, Phone } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/components/cart-context";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// `desktop: false` = only in the mobile menu (keeps the desktop bar compact).
const NAV_LINKS = [
  { href: "/", key: "nav.home", desktop: true },
  { href: "/shop", key: "nav.shop", desktop: true },
  { href: "/#how", key: "nav.how", desktop: true },
  { href: "/#reviews", key: "nav.reviews", desktop: true },
  { href: "/about", key: "nav.about", desktop: true },
  { href: "/contact", key: "nav.contact", desktop: true },
] as const;

const DESKTOP_LINK_CLASS =
  "font-semibold text-foreground hover:text-primary transition-colors duration-200 relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full";

export function Header() {
  const { t, locale, setLocale } = useI18n();
  const { totalItems } = useCart();
  const es = locale === "es";

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-3 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-24 w-24 -my-3">
            <Image
              src="/Images/WeMarkLogo2.png"
              alt="WeMark"
              fill
              className="object-contain scale-115 drop-shadow-lg"
              sizes="96px"
              priority
            />
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 whitespace-nowrap text-sm lg:flex xl:gap-10">
          {NAV_LINKS.filter((link) => link.desktop).map((link) => (
            <Link key={link.href} href={link.href} className={DESKTOP_LINK_CLASS}>
              {t(link.key)}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switch */}
          <div className="inline-flex h-10 items-center overflow-hidden rounded-xl border border-border bg-background shadow-sm">
            <button
              onClick={() => setLocale("en")}
              className={`h-10 px-3 text-xs font-semibold transition ${
                locale === "en"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale("es")}
              className={`h-10 px-3 text-xs font-semibold transition ${
                locale === "es"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              ES
            </button>
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background shadow-sm transition hover:bg-muted"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
                {totalItems}
              </span>
            )}
          </Link>

          {/* CTA */}
          <Link
            href="/customize/shadow-boxes"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-md transition-all duration-200 ease-out hover:-translate-y-[2px] hover:shadow-lg"
          >
            {locale === "es" ? "Personaliza tu cuadro" : "Design your shadow box"}
          </Link>

          {/* Mobile menu (the desktop nav is hidden below lg) */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background shadow-sm transition hover:bg-muted lg:hidden"
                aria-label={es ? "Abrir menú" : "Open menu"}
              >
                <Menu className="h-5 w-5 text-foreground" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[85%] max-w-xs flex-col gap-0 p-0">
              <div className="border-b border-border px-6 py-5">
                <SheetTitle className="font-serif text-2xl">WeMark</SheetTitle>
                <SheetDescription className="text-xs">
                  {es ? "Regalos personalizados hechos a mano" : "Handcrafted personalized gifts"}
                </SheetDescription>
              </div>

              <nav className="flex flex-col px-3 py-4">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-lg px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary"
                    >
                      {t(link.key)}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="px-6">
                <SheetClose asChild>
                  <Link
                    href="/customize/shadow-boxes"
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-md"
                  >
                    {es ? "Personaliza tu cuadro" : "Design your shadow box"}
                  </Link>
                </SheetClose>
              </div>

              <div className="mt-auto space-y-3 border-t border-border px-6 py-5 text-sm text-muted-foreground">
                <a href="mailto:we.mark026@gmail.com" className="flex items-center gap-2 hover:text-primary">
                  <Mail className="h-4 w-4 text-primary" /> we.mark026@gmail.com
                </a>
                <a href="tel:+17543328861" className="flex items-center gap-2 hover:text-primary">
                  <Phone className="h-4 w-4 text-primary" /> +1 (754) 332-8861
                </a>
                <a
                  href="https://www.instagram.com/we_mark26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary"
                >
                  <Instagram className="h-4 w-4 text-primary" /> @we_mark26
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
