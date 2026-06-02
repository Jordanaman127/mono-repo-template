import type { Config } from "tailwindcss";
// @ts-expect-error nativewind/preset ships a CommonJS preset without module typings.
import nativewind from "nativewind/preset";
import preset from "@repo/ui/tailwind-preset";

const config: Config = {
  darkMode: "class",
  presets: [preset, nativewind],
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
