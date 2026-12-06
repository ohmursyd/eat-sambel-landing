"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function SignUpPage() {
  const { signUp } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError("Kata laluan mesti sekurang-kurangnya 6 aksara.");
      return;
    }
    setSubmitting(true);
    const { error } = await signUp(email, password, fullName);
    setSubmitting(false);
    if (error) {
      setError(error);
      return;
    }
    setDone(true);
    setTimeout(() => router.push("/"), 2500);
  }

  if (done) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 py-16 text-center">
        <CheckCircle2 className="h-10 w-10 text-accent" strokeWidth={1.5} />
        <h1 className="mt-4 text-2xl font-medium text-text-primary">Daftar berjaya</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Akaun anda dah siap. Membawa anda balik ke laman utama.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-medium text-text-primary">Daftar akaun</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Daftar untuk mula order sambal kegemaran anda.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="mb-1 block text-sm text-text-secondary">Nama penuh</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-hairline bg-card px-4 py-2.5 text-text-primary outline-none focus:border-accent"
            placeholder="Nama anda"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-text-secondary">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-hairline bg-card px-4 py-2.5 text-text-primary outline-none focus:border-accent"
            placeholder="awak@email.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-text-secondary">Kata laluan</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-hairline bg-card px-4 py-2.5 text-text-primary outline-none focus:border-accent"
            placeholder="Minimum 6 aksara"
          />
        </div>

        {error && (
          <p className="rounded-lg bg-raised px-3 py-2 text-sm text-accent-ink">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-accent py-3 text-sm font-medium text-white transition-colors hover:bg-accent-ink disabled:opacity-60"
        >
          {submitting ? "Tunggu sekejap..." : "Daftar"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Dah ada akaun?{" "}
        <Link href="/sign-in" className="font-medium text-accent">
          Log masuk
        </Link>
      </p>
    </div>
  );
}
