import { getTranslations } from "next-intl/server";
import { Ban, Baby, CalendarX, Check, Eye, Hourglass, Utensils, X } from "lucide-react";
import { Reveal } from "../ui/reveal";
import { SmartImage } from "../ui/smart-image";

export async function Readiness() {
  const t = await getTranslations("Food");

  const groups = [
    {
      title: t("readyTitle"), color: "#7A9E7E", HeadIcon: Check,
      tiles: [
        { key: "ready1", Icon: Baby }, { key: "ready2", Icon: Eye }, { key: "ready3", Icon: Utensils },
      ],
    },
    {
      title: t("notReadyTitle"), color: "#D96B6B", HeadIcon: X,
      tiles: [
        { key: "notReady1", Icon: Ban }, { key: "notReady2", Icon: Hourglass }, { key: "notReady3", Icon: CalendarX },
      ],
    },
  ];

  return (
    <section className="mt-7">
      <Reveal inView>
        <div className="rounded-[20px] bg-[#F5ECE6] p-4.5 md:p-6">
          <h2 className="text-[22px] text-[#2B303A] md:text-[26px]">{t("readinessTitle")}</h2>
          <p className="mt-0.5 text-[14px] text-[#6B645C]">{t("readinessSub")}</p>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {groups.map((g) => (
              <div key={g.title} className="rounded-[14px] bg-white/70 p-3.5">
                <p className="flex items-center gap-2 text-[14px]" style={{ color: g.color }}>
                  <span
                    className="flex h-5.5 w-5.5 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: g.color }}
                  >
                    <g.HeadIcon size={13} aria-hidden="true" />
                  </span>
                  {g.title}
                </p>
                <ul className="mt-2.5 space-y-2.5">
                  {g.tiles.map(({ key, Icon }) => (
                    <li key={key} className="flex items-center gap-3">
                      <span
                        className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full"
                        style={{ backgroundColor: `${g.color}1F` }}
                      >
                        <SmartImage
                          src={`/images/readiness/${key}.jpg`}
                          alt=""
                          sizes="44px"
                          fallback={
                            <span className="flex h-full w-full items-center justify-center" style={{ color: g.color }}>
                              <Icon size={20} aria-hidden="true" />
                            </span>
                          }
                        />
                      </span>
                      <span className="text-[15px] leading-[1.7] text-[#2B303A]">{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[12px] leading-[1.7] text-[#6B645C]">{t("readinessNote")}</p>
        </div>
      </Reveal>
    </section>
  );
}