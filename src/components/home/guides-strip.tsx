import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "../../i18n/navigation";
import { GUIDES } from "../../data/guides";
import { GuideTiles, type Tile } from "../guides/guide-tiles";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "./section-heading";

export async function GuidesStrip() {
  const t = await getTranslations("Guides");
  const h = await getTranslations("HomeGuides");

  const tiles: Tile[] = GUIDES.filter((g) => g.home).map((g) => ({
    ...g,
    title: t(`${g.key}.title`),
    line: t(`${g.key}.line`),
  }));

  return (
    <section className="mx-auto max-w-300 px-5 py-10 md:py-18">
      <Reveal inView>
        <SectionHeading
          eyebrow={h("eyebrow")}
          title={h("title")}
          subtitle={h("subtitle")}
        />
      </Reveal>

      <div className="mt-8">
        <GuideTiles
          tiles={tiles}
          soon={t("soon")}
          gridClass="grid-cols-2 gap-[16px] lg:grid-cols-4 lg:gap-[24px]"
        />
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 rounded-full bg-[#2B303A] px-6 py-3 text-[15px] text-white transition-transform hover:scale-[1.03]"
        >
          {h("cta")}
          <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
