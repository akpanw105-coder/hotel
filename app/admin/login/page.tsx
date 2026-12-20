"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to authentication service."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-espresso/15 rounded-md p-8">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-widest text-taupe">
            Staff Portal
          </p>
          <h1 className="font-display text-3xl text-espresso mt-1">
            Ekorinim House
          </h1>
          <p className="text-sm text-taupe mt-1">
            Sign in with your authorised receptionist or administrator account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-espresso mb-1">
              Staff Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="reception@ekorinimhouse.com"
              className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white text-espresso focus:outline-none focus:border-espresso"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-espresso mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white text-espresso focus:outline-none focus:border-espresso"
            />
          </div>

          {error && (
            <div className="p-3 rounded bg-cream/80 border border-espresso/20 text-xs text-espresso">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded bg-espresso text-warm-white text-sm font-medium hover:opacity-90 disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
