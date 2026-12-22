"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api, ApiError, clearToken, errorText, getToken, type User } from "@/lib/api";
import { LoadProblem } from "../LoadState";

type Props = { title?: string; adminOnly?: boolean; children: (user: User) => React.ReactNode };

/** Checks who is signed in before showing a staff page. */
export function StaffPage({ title, adminOnly, children }: Props) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    const check = async () => {
      if (!getToken()) return router.replace("/login");
      try {
        const { user } = await api<{ user: User }>("/auth/me", { auth: true });
        if (!live) return;
        if (adminOnly && user.role !== "admin") return router.replace("/admin");
        setUser(user);
      } catch (e) {
        if (!live) return;
        // Only a rejected login signs you out. A sleeping or unreachable server does not.
        if (e instanceof ApiError && (e.status === 401 || e.status === 404)) {
          clearToken();
          router.replace("/login");
        } else setError(errorText(e));
      }
    };
    check();
    return () => {
      live = false;
    };
  }, [router, adminOnly, attempt]);

  const retry = useCallback(() => {
    setError("");
    setAttempt((n) => n + 1);
  }, []);

  const logout = () => {
    clearToken();
    router.push("/login");
  };

  return (
    <>
      <header className="staff-bar">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/logo.webp" width={320} height={320} alt="" />
          <span>A Little Flower Academy</span>
        </Link>
        <button type="button" className="button" onClick={logout}>
          Log out
        </button>
      </header>
      <main className="staff-main">
        {title && (
          <>
            <Link href="/admin" className="text-button">
              Back to dashboard
            </Link>
            <h1>{title}</h1>
          </>
        )}
        {error ? (
          <LoadProblem text={error} onRetry={retry} />
        ) : user ? (
          children(user)
        ) : (
          <p className="quiet" role="status">
            Checking your login…
          </p>
        )}
      </main>
    </>
  );
}
