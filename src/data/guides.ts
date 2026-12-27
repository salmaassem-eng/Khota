export type GuideKey = "food" | "play" | "sleep" | "weaning" | "firstAid" | "teething";

/* home: true = يظهر في الصفحة الرئيسية (خلّيهم 4). live: false = "قريبًا" ومش بيتفتح. */
export const GUIDES: { key: GuideKey; href: string; live: boolean; color: string; home: boolean }[] = [
  { key: "food", href: "/guides/food", live: true, color: "#7A9E7E", home: true },
  { key: "play", href: "/guides/play", live: true, color: "#E88D67", home: true },
  { key: "sleep", href: "/planners/sleep", live: true, color: "#8FA6D6", home: true },
  { key: "weaning", href: "/guides/weaning", live: true, color: "#6FBFD1", home: true },
  { key: "teething", href: "/guides/teething", live: true, color: "#F2C14E", home: false },
  { key: "firstAid", href: "/guides/first-aid", live: false, color: "#D96B6B", home: false },
];