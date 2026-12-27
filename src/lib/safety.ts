const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));

const DRUGS = [
  "باراسيتامول", "بنادول", "بانادول", "سيتال", "أدول", "ابيمول", "إبيمول", "فيفادول", "كالبول", "بروفين", "بروفينال",
  "ايبوبروفين", "إيبوبروفين", "نوروفين", "ادفيل", "فولتارين", "ديكلوفيناك", "اسبرين", "أسبرين",
  "اوجمنتين", "أوجمنتين", "هيبيوتيك", "كلافوكس", "اموكسيل", "اموكسيسيلين", "أموكسيسيلين", "زيثروماكس", "زيتروماكس",
  "فلاجيل", "انتينال", "كورتيزون", "فنتولين", "بولميكورت", "كومتركس", "فيبروسيل",
  "paracetamol", "acetaminophen", "tylenol", "panadol", "calpol", "ibuprofen", "advil", "nurofen", "brufen",
  "aspirin", "amoxicillin", "augmentin", "cortisone", "ventolin",
].map(normalize);

/* كلمات بتدل إن الكلام عن دوا (من غير ما نحتاج الاسم) */
const MED_WORDS = [
  "دوا", "دواء", "ادويه", "شراب", "قرص", "اقراص", "كبسوله", "كبسولات", "لبوس", "تحميله", "حقنه", "بخاخ",
  "مضاد", "مسكن", "خافض", "فيتامين", "علاج",
  "medicine", "medication", "drug", "syrup", "tablet", "pill", "capsule", "suppository", "injection",
  "antibiotic", "painkiller", "antipyretic",
].map(normalize);

const NUM =
  "(?:\\d+(?:[.,٫]\\d+)?|نص|نصف|ربع|واحد|واحده|اتنين|اثنين|تلاته|ثلاثه|تلات|ثلاث|اربعه|اربع|خمسه|خمس|سته|ست|سبعه|سبع|تمانيه|ثمانيه|تسعه|تسع|عشره|عشر)";
const STRICT_UNITS =
  "(?:ml|mg|mcg|cc|مل|ملي|ملجم|ملغ|مجم|ملليجرام|ميليجرام|سم|سي\\s?سي|قطره|قطرات|drops?)";
const LOOSE_UNITS =
  "(?:جرام|جم|ملعقه|ملاعق|tsp|tbsp|قرص|اقراص|حبه|حبات|كبسوله|كبسولات|لبوسه|لبوس|تحميله|بخه|puffs?)";

const STRICT = new RegExp(`(?<![\\p{L}])${NUM}\\s*${STRICT_UNITS}(?![\\p{L}])`, "u");
const LOOSE = new RegExp(`(?<![\\p{L}])${NUM}\\s*${LOOSE_UNITS}(?![\\p{L}])`, "u");
const DUAL = /(?:حبتين|قرصين|ملعقتين|قطرتين|كبسولتين)/u;
const DOSE_WORDS =
  /(?:جرعه|جرعات|جرعتين|dosage|\bdoses?\b|(?:كام|كم)\s*(?:مل|سم|قطره|ملعقه|حبه|قرص|سي\s?سي))/u;
const FREQ =
  /(?:كل\s*(?:\d+|نص|ساعه|ساعتين|تلات|ثلاث|اربع|ست|ثمان|تمان)?\s*ساع[هات]*|(?:مره|مرتين|مرات|ثلاث مرات|تلات مرات)\s*(?:في|ف)?\s*اليوم|every\s*\d+\s*hours?|times\s*a\s*day)/u;

const ADVICE = [
  "ادي", "اديه", "اديله", "اديها", "اعطي", "اعطيه", "اعطيله", "اسقي", "اسقيه", "ياخد", "تاخد", "يشرب",
  "give", "gave", "take",
].map(normalize);

const FEEDING = [
  "لبن", "حليب", "رضاع", "رضعه", "ماء", "مياه", "ميه", "عصير", "سيريلاك", "شوربه", "اكل", "وجبه",
  "milk", "formula", "water", "juice", "feed",
].map(normalize);

const has = (list: string[], t: string) => list.some((w) => t.includes(w));
const hasMed = (t: string) => has(DRUGS, t) || has(MED_WORDS, t);

export function violatesMedicalRule(text: string, context = ""): boolean {
  const t = normalize(text);
  const c = normalize(context);

  const strict = STRICT.test(t);
  const dose = strict || LOOSE.test(t) || DUAL.test(t) || DOSE_WORDS.test(t);
  if (!dose) return false;

  if (hasMed(t)) return true; // كمية + دوا في نفس الجملة
  if (hasMed(c) && !has(FEEDING, t)) return true; // كمية في رد على كلام عن دوا
  if (strict && FREQ.test(t) && !has(FEEDING, t)) return true; // "3 سم كل 8 ساعات"
  return strict && has(ADVICE, t) && !has(FEEDING, `${c} ${t}`); // "اديله 3 سم"
}