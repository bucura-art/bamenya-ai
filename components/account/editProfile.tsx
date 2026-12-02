"use client";

import { useState, type FormEvent } from "react";
import Modal from "@/components/ui/Modal";
import { Text } from "@/components/ui/Text";
import { useUserProfile } from "@/hooks/useUserProfile";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

type EditProfileProps = {
  onClose: () => void;
  onProfileUpdated: () => void;
};

export default function EditProfile({
  onClose,
  onProfileUpdated,
}: EditProfileProps) {
  const {
    fullName,
    setFullName,
    isLoading,
    error: loadError,
  } = useUserProfile();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
      onProfileUpdated();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Failed to update name.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose}>
      <section className="card relative border-[#dce8df] bg-white">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close edit profile dialog"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d8e5dc] bg-white text-stone-700 transition hover:border-emerald-300 hover:text-emerald-700"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

        <h2 className="pr-10 text-xl font-semibold text-stone-900">
          Edit profile
        </h2>
        <Text size="base" className="mt-2 text-stone-700">
          Update your username.
        </Text>

        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <label
            className="block text-sm font-medium text-stone-700"
            htmlFor="fullName"
          >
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

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#d8e5dc] px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-[#f5f8f6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || isSaving}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </section>
    </Modal>
  );
}