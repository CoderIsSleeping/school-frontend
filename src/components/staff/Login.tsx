"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api, errorText, setToken } from "@/lib/api";
import { SCHOOL } from "@/lib/site";
import { PaintedFlower } from "../PetalShape";

const value = (form: HTMLFormElement, name: string) => String(new FormData(form).get(name) ?? "");

export function Login() {
  const router = useRouter();
  const [registering, setRegistering] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  const run = async (work: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setDone("");
    try {
      await work();
    } catch (e) {
      setError(errorText(e));
    }
    setBusy(false);
  };

  const login = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    run(async () => {
      const { token } = await api<{ token: string }>("/auth/login", {
        method: "POST",
        json: { username: value(form, "username").trim(), password: value(form, "password") },
      });
      setToken(token);
      router.push("/admin");
    });
  };

  const register = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    run(async () => {
      await api("/auth/register", {
        method: "POST",
        json: { name: value(form, "name").trim(), email: value(form, "email").trim(), password: value(form, "password") },
      });
      form.reset();
      setDone("Registration sent. You can log in once an admin approves it.");
    });
  };

  const swap = () => {
    setRegistering(!registering);
    setError("");
    setDone("");
  };

  return (
    <main className="login">
      <PaintedFlower />
      <div className="login-box">
        <Link href="/" className="login-home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/logo.webp" width={320} height={320} alt="A Little Flower Academy, home page" />
        </Link>
        <h1>{registering ? "Register as a teacher" : "Staff login"}</h1>

        {registering ? (
          <form key="register" onSubmit={register}>
            <Field label="Full name" name="name" autoComplete="name" />
            <Field label="Email" name="email" type="email" autoComplete="email" />
            <Field label="Password" name="password" type="password" autoComplete="new-password" minLength={6} hint="At least 6 characters" />
            <button className="button solid" disabled={busy}>
              {busy ? "Registering…" : "Register"}
            </button>
          </form>
        ) : (
          <form key="login" onSubmit={login}>
            <Field label="Email or username" name="username" autoComplete="username" />
            <Field label="Password" name="password" type="password" autoComplete="current-password" />
            <button className="button solid" disabled={busy}>
              {busy ? "Logging in…" : "Log in"}
            </button>
          </form>
        )}

        <p role="alert" className="form-error">
          {error}
        </p>
        <p role="status" className="form-done">
          {done}
        </p>

        <button type="button" className="text-button" onClick={swap}>
          {registering ? "Already have an account? Log in" : "New teacher? Register"}
        </button>
        {!registering && (
          <p className="login-help">
            Forgot your password? Call the school office on <a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a>.
          </p>
        )}
      </div>
    </main>
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; hint?: string };

function Field({ label, hint, name, ...input }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} required aria-describedby={hint ? `${name}-hint` : undefined} {...input} />
      {hint && <small id={`${name}-hint`}>{hint}</small>}
    </div>
  );
}
