import { en, TranslationSchema } from "./locales/en";
import { bn } from "./locales/bn";
import { hi } from "./locales/hi";
import { ar } from "./locales/ar";

export type Language = "en" | "bn" | "hi" | "ar";

export const translations = {
  en,
  bn,
  hi,
  ar,
};

export type { TranslationSchema };
