"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Petals } from "@/components/petals";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--wm-delay": `${ms}ms` }) as CSSProperties;
const tilt = (ms: number, deg: number) => ({ "--wm-delay": `${ms}ms`, "--wm-tilt": `${deg}deg` }) as CSSProperties;
const PHOTO = "group relative overflow-hidden rounded-lg shadow-lg wm-pop-in";
const IMG = "object-cover transition-transform duration-700 ease-out group-hover:scale-105";

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-secondary/30">
      <Petals />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 py-16 lg:py-24">
          {/* Text Content */}
          <div className="order-1 lg:order-1 flex-1 text-center lg:text-left">
            <span style={delay(0)} className="wm-fade-up inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary">
              {t("hero.badge")}
            </span>
            <h1 style={delay(120)} className="wm-fade-up mt-6 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              {t("hero.title.1")}
              <span className="text-primary">{t("hero.title.2")}</span>
            </h1>
            <p style={delay(260)} className="wm-fade-up mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed mx-auto lg:mx-0">
              {t("hero.description")}
            </p>
            <div style={delay(400)} className="wm-fade-up mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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
                className="text-base bg-transparent hover:bg-primary hover:text-white transition-all duration-200 hover:-translate-y-[2px] hover:shadow-lg"
              >
                <Link href="/about">{t("hero.cta.about")}</Link>
              </Button>
            </div>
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
