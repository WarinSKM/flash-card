import { extendTailwindMerge } from "tailwind-merge";
import tailwindConfig from "@/tailwind.config";

const theme = tailwindConfig.theme?.extend;

function extractKeys(obj: Record<string, unknown> | undefined): string[] {
  return obj ? Object.keys(obj) : [];
}

function extractColorKeys(
  colors: Record<string, unknown> | undefined,
): string[] {
  if (!colors) return [];
  const keys: string[] = [];
  for (const [group, value] of Object.entries(colors)) {
    if (typeof value === "object" && value !== null) {
      for (const shade of Object.keys(value)) {
        keys.push(`${group}-${shade}`);
      }
    } else {
      keys.push(group);
    }
  }
  return keys;
}

const spacingKeys = extractKeys(
  theme?.spacing as Record<string, unknown> | undefined,
);
const borderRadiusKeys = extractKeys(
  theme?.borderRadius as Record<string, unknown> | undefined,
);
const fontSizeKeys = extractKeys(
  theme?.fontSize as Record<string, unknown> | undefined,
);
const colorKeys = extractColorKeys(
  theme?.colors as Record<string, Record<string, string>> | undefined,
);

export const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": fontSizeKeys.map((k) => `text-${k}`),
    },
    theme: {
      spacing: spacingKeys,
      borderRadius: borderRadiusKeys,
      colors: colorKeys,
    },
  },
});

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(inputs.filter(Boolean).join(" "));
}
