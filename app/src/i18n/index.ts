// Site locales. The first one is the default, served at the root; the others
// are built under their `prefix` (e.g. /fr/index.html).

import { en } from "./en.ts";
import { fr } from "./fr.ts";

export const LOCALES = [
  { code: "en", prefix: "", ogLocale: "en_US", name: "English", flag: "gb", messages: en },
  { code: "fr", prefix: "/fr", ogLocale: "fr_FR", name: "Français", flag: "fr", messages: fr },
];
