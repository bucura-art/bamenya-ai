"use client";

import { useEffect, useState } from "react";
import { Text } from "@/components/ui/Text";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { useHeader } from "@/components/layout/HeaderContext";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function SettingsPage() {
  const {
    fullName,
    setFullName,
    isLoading,
    error: loadError,
  } = useUserProfile();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const { setTitle } = useHeader();

  useEffect(() => {
    setTitle("Settings");
  }, [setTitle]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();

    if (!trimmedName) {
      setFormError("Name cannot be empty.");
      return;
    }

    setIsSaving(true);
    setFormError(null);
    setMessage(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(userError?.message || "User session not found.");
      }

      const { error: authUpdateError } = await supabase.auth.updateUser({
        data: { full_name: trimmedName },
      });

      if (authUpdateError) {
        throw authUpdateError;
      }

      const { error: profileUpdateError } = await supabase
        .from("profiles")
        .upsert(
          {
            id: user.id,
            full_name: trimmedName,
          },
          { onConflict: "id" },
        );

      if (profileUpdateError) {
        throw profileUpdateError;
      }

      setMessage("Your name has been updated.");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to update name.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <section className="card border-[#dce8df] bg-white">
        <Text size="base" className="mt-2 text-stone-700">
          Update your username.
        </Text>

        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-stone-700" htmlFor="fullName">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            disabled={isLoading || isSaving}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#d8e5dc] bg-white px-3 py-2 text-stone-900 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-[#f5f8f6]"
          />

          {formError || loadError ? (
            <Text size="sm" className="text-red-600">
              {formError || loadError}
            </Text>
          ) : null}

          {message ? (
            <Text size="sm" className="text-emerald-700">
              {message}
            </Text>
          ) : null}

          <button
            type="submit"
            disabled={isLoading || isSaving}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </section>

    </div>
  );
}
