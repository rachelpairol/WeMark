"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Petals } from "@/components/petals";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappLink } from "@/lib/whatsapp";
import { shadowBoxCategory } from "@/lib/categories";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--wm-delay": `${ms}ms` }) as CSSProperties;
const tilt = (ms: number, deg: number) => ({ "--wm-delay": `${ms}ms`, "--wm-tilt": `${deg}deg` }) as CSSProperties;
const PHOTO = "group relative overflow-hidden rounded-lg shadow-lg wm-pop-in";
const IMG = "object-cover transition-transform duration-700 ease-out group-hover:scale-105";

export function HeroSection() {
  const { t, locale } = useI18n();
  const es = locale === "es";

  return (
    <section className="relative overflow-hidden bg-secondary/30">
      <Petals />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 py-10 sm:py-16 lg:py-24">
          {/* Text Content */}
          <div className="order-1 lg:order-1 flex-1 text-center lg:text-left">
            <h1 style={delay(0)} className="wm-fade-up font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              {t("hero.title.1")}
              <span className="text-primary">{t("hero.title.2")}</span>
            </h1>
            <p style={delay(140)} className="wm-fade-up mt-4 sm:mt-6 max-w-lg text-base sm:text-lg text-muted-foreground leading-relaxed mx-auto lg:mx-0">
              {t("hero.description")}
            </p>
            <div style={delay(280)} className="wm-fade-up mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="gap-2 text-base transition-all duration-200 hover:-translate-y-[2px] hover:shadow-lg"
              >
                <Link href="/shop">
                  {t("hero.cta.shop")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2 text-base bg-background/70 border-[#128C7E]/40 text-foreground hover:bg-[#25D366]/10 hover:text-foreground transition-all duration-200 hover:-translate-y-[2px] hover:shadow-lg"
              >
                <a
                  href={whatsappLink(t("hero.cta.whatsappMessage"))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#128C7E]" />
                  {t("hero.cta.whatsapp")}
                </a>
              </Button>
            </div>
            <ul
              style={delay(420)}
              className="wm-fade-up mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground lg:justify-start"
            >
              <li>{t("hero.trust.handmade")}</li>
              <li>{t("hero.trust.local")}</li>
              <li>
                {es ? "Cuadros desde " : "Shadow boxes from "}
                <span className="font-semibold text-foreground">${shadowBoxCategory.priceFrom}</span>
              </li>
            </ul>
          </div>

          {/* Hero Image Grid */}
          <div className="order-2 lg:order-2 flex-1 relative w-full max-w-lg lg:max-w-none">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div style={tilt(300, -4)} className={`${PHOTO} aspect-[3/4]`}>
                  <Image
                    src="/Images/hero-elefante-bebe.webp"
                    alt="Baby elephant shadow box made of paper roses"
                    fill
                    className={IMG}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    priority
                  />
                </div>
                <div style={tilt(650, 3)} className={`${PHOTO} aspect-square`}>
                  <Image
                    src="/Images/hero-mariposa.webp"
                    alt="Butterfly shadow box made of paper roses"
                    fill
                    className={IMG}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div style={tilt(480, 4)} className={`${PHOTO} aspect-square`}>
                  <Image
                    src="/Images/hero-regalo-aniversario.webp"
                    alt="Anniversary surprise gift with balloons"
                    fill
                    className={IMG}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div style={tilt(820, -3)} className={`${PHOTO} aspect-[3/4]`}>
                  <Image
                    src="/Images/3-IMG_2883 (1).jpg"
                    alt="Pink paper rose heart shadow box"
                    fill
                    className={IMG}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
