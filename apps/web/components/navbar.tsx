"use client";

import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const { data: session, isPending } = useSession();

  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-base font-semibold">
          Procomm
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? null : session ? (
            <Button
              variant="ghost"
              size="default"
              onClick={() => signOut({ fetchOptions: { onSuccess: () => window.location.reload() } })}
            >
              Sign out
            </Button>
          ) : (
            <Button asChild variant="default" size="default">
              <Link href="/login">Sign in</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
