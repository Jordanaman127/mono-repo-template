import { View, Text, Pressable } from "react-native";
import { useThemeStore } from "../lib/theme-store";
import type { Theme } from "@repo/shared";

const options: { label: string; value: Theme }[] = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();

  return (
    <View className="flex-row rounded-lg bg-muted p-1">
      {options.map((option) => {
        const isActive = theme === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => setTheme(option.value)}
            className={`flex-1 items-center rounded-md px-3 py-1.5 ${
              isActive ? "bg-background shadow-sm" : ""
            }`}
          >
            <Text
              className={`text-sm font-medium ${
                isActive ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
