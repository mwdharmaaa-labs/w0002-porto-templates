import type { ThemeId } from "@/core/config/schema";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  swatch: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "soft-sage",
    label: "Light",
    description: "Warm editorial light",
    swatch: "#5a8357",
  },
  {
    id: "monocrom",
    label: "Dark",
    description: "Soothing grayscale dark",
    swatch: "#171717",
  },
];

export const THEME_STORAGE_KEY = "porto-template-theme";
