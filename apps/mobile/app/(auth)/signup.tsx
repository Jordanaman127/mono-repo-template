import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Link } from "expo-router";
import { signUp, signIn } from "../../lib/auth-client";
import { GitBranch, Globe, Apple } from "lucide-react-native";

export default function SignupScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    setError("");
    setLoading(true);

    const result = await signUp.email({ name, email, password });

    if (result.error) {
      setError(result.error.message ?? "Unable to create your account. Please try again.");
    }

    setLoading(false);
  }

  async function handleSocialLogin(provider: "github" | "google" | "apple") {
    await signIn.social({ provider, callbackURL: "/" });
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerClassName="flex-1 justify-center px-6 py-12"
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-10">
          <Text className="text-4xl font-bold tracking-tight text-foreground">
            Get started
          </Text>
          <Text className="mt-2 text-lg text-muted-foreground">
            Create your account
          </Text>
        </View>

        <View className="gap-3 mb-8">
          <Pressable
            className="flex-row items-center justify-center gap-3 rounded-xl border border-border bg-card py-3.5 active:opacity-70"
            onPress={() => handleSocialLogin("github")}
          >
            <GitBranch size={18} color="#71717a" />
            <Text className="text-sm font-medium text-foreground">
              Continue with GitHub
            </Text>
          </Pressable>
          <Pressable
            className="flex-row items-center justify-center gap-3 rounded-xl border border-border bg-card py-3.5 active:opacity-70"
            onPress={() => handleSocialLogin("google")}
          >
            <Globe size={18} color="#71717a" />
            <Text className="text-sm font-medium text-foreground">
              Continue with Google
            </Text>
          </Pressable>
          <Pressable
            className="flex-row items-center justify-center gap-3 rounded-xl border border-border bg-card py-3.5 active:opacity-70"
            onPress={() => handleSocialLogin("apple")}
          >
            <Apple size={18} color="#71717a" />
            <Text className="text-sm font-medium text-foreground">
              Continue with Apple
            </Text>
          </Pressable>
        </View>

        <View className="flex-row items-center gap-4 mb-8">
          <View className="flex-1 h-px bg-border" />
          <Text className="text-xs uppercase tracking-wider text-muted-foreground">
            or
          </Text>
          <View className="flex-1 h-px bg-border" />
        </View>

        <View className="gap-5">
          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground">Name</Text>
            <TextInput
              className="h-12 rounded-xl border border-input bg-card px-4 text-base text-foreground"
              placeholder="Your name"
              placeholderTextColor="#a1a1aa"
              value={name}
              onChangeText={setName}
              autoComplete="name"
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground">Email</Text>
            <TextInput
              className="h-12 rounded-xl border border-input bg-card px-4 text-base text-foreground"
              placeholder="you@example.com"
              placeholderTextColor="#a1a1aa"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground">Password</Text>
            <TextInput
              className="h-12 rounded-xl border border-input bg-card px-4 text-base text-foreground"
              placeholder="Min 8 characters"
              placeholderTextColor="#a1a1aa"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="new-password"
            />
          </View>

          {error ? (
            <View className="rounded-xl bg-destructive/10 px-4 py-3">
              <Text className="text-sm text-destructive">{error}</Text>
            </View>
          ) : null}

          <Pressable
            className="h-12 items-center justify-center rounded-xl bg-primary active:opacity-80"
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-base font-semibold text-primary-foreground">
                Create account
              </Text>
            )}
          </Pressable>
        </View>

        <View className="mt-8 flex-row justify-center">
          <Text className="text-sm text-muted-foreground">
            Already have an account?{" "}
          </Text>
          <Link href="/login" asChild>
            <Pressable>
              <Text className="text-sm font-semibold text-primary">
                Sign in
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
