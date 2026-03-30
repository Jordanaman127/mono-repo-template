import "../global.css";
import { Stack, useRouter, useSegments } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useColorScheme } from "nativewind";
import { StatusBar } from "expo-status-bar";
import { useThemeStore } from "../lib/theme-store";
import { useSession } from "../lib/auth-client";

function ThemeSync() {
  const theme = useThemeStore((s) => s.theme);
  const { setColorScheme } = useColorScheme();

  useEffect(() => {
    setColorScheme(theme);
  }, [theme, setColorScheme]);

  const statusBarStyle =
    theme === "system"
      ? "auto"
      : theme === "dark"
        ? "light"
        : "dark";

  return <StatusBar style={statusBarStyle} />;
}

function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!session && !inAuthGroup) {
      router.replace("/login");
    } else if (session && inAuthGroup) {
      router.replace("/");
    }
  }, [session, isPending, segments]);

  if (isPending) return null;

  return <>{children}</>;
}

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());
  const isHydrated = useThemeStore((s) => s.isHydrated);
  const hydrate = useThemeStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!isHydrated) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeSync />
      <AuthGate>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(app)" />
        </Stack>
      </AuthGate>
    </QueryClientProvider>
  );
}
