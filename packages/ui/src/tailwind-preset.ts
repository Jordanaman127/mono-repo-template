import type { Config } from "tailwindcss";
import { colors } from "./colors";

const preset: Config = {
  content: [],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
      },
    },
  },
};

export default preset;
