import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRight, Ban, EyeOff, Flag, Heart, Pill, ShieldCheck, Stethoscope } from "lucide-react";
import { routing } from "../../../../i18n/routing";
import { Link } from "../../../../i18n/navigation";
import { Reveal } from "../../../../components/ui/reveal";

const RULES = [
  { n: 1, Icon: Heart, color: "#E88D67" },
  { n: 2, Icon: Pill, color: "#D96B6B" },
  { n: 3, Icon: Stethoscope, color: "#8FA6D6" },
  { n: 4, Icon: ShieldCheck, color: "#7A9E7E" },
  { n: 5, Icon: Ban, color: "#D4A017" },
  { n: 6, Icon: Flag, color: "#4FA8BC" },
] as const;

export default async function RulesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Rules");

  return (
    <main className="mx-auto max-w-180 px-5 py-8 md:py-12">
      <Link href="/community" className="inline-flex items-center gap-1.5 text-[14px] text-[#6B645C] hover:text-[#E88D67]">
        <ArrowRight size={16} className="ltr:rotate-180" aria-hidden="true" />
        {t("back")}
      </Link>

      <Reveal>
        <span className="mt-4 inline-block rounded-full bg-[#F5ECE6] px-3.5 py-1.5 text-[13px] text-[#6B645C]">
          {t("eyebrow")}
        </span>
        <h1 className="mt-3 text-[32px] leading-[1.3] text-[#2B303A] md:text-[44px]">{t("title")}</h1>
        <p className="mt-2 text-[16px] leading-[1.9] text-[#6B645C]">{t("intro")}</p>
      </Reveal>

      <ol className="mt-6 divide-y divide-[#F5ECE6]">
        {RULES.map(({ n, Icon, color }) => (
          <li key={n} className="flex gap-3.5 py-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: color }}
            >
              <Icon size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[18px] text-[#2B303A]">{t(`r${n}Title`)}</h2>
              <p className="mt-0.5 text-[15px] leading-[1.9] text-[#6B645C]">{t(`r${n}Text`)}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-2 flex gap-3 rounded-[14px] bg-[#F5ECE6] p-4">
        <EyeOff size={20} className="mt-0.5 shrink-0 text-[#6B645C]" aria-hidden="true" />
        <div>
          <h2 className="text-[16px] text-[#2B303A]">{t("anonTitle")}</h2>
          <p className="mt-0.5 text-[14px] leading-[1.9] text-[#6B645C]">{t("anonText")}</p>
        </div>
      </div>
    </main>
  );
}