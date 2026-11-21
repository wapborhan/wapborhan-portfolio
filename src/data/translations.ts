import { en, TranslationSchema } from "./locales/en";
import { bn } from "./locales/bn";

export type Language = "en" | "bn";

export const translations = {
  en,
  bn,
};

export type { TranslationSchema };
