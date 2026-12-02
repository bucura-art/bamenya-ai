"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Text } from "@/components/ui/Text";
import EditProfile from "@/components/account/editProfile";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useHeader } from "@/components/layout/HeaderContext";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

export default function AccountPage() {
  const {
    user,
    fullName,
    isLoading,
    error,
    refreshProfile,
  } = useUserProfile();
  const { setTitle } = useHeader();
  const router = useRouter();
  const username = fullName.trim();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  useEffect(() => {
    setTitle("Account");
  }, [setTitle]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signOutError } = await supabase.auth.signOut();

      if (signOutError) {
        throw signOutError;
      }

      router.push("/login");
      router.refresh();
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Failed to log out.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleProfileUpdated = () => {
    void refreshProfile();
  };

  return (
    <>
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col gap-4">
        <section className="card border-[#dce8df] bg-white">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-stone-900">Profile</h2>
            <button
              type="button"
              onClick={() => setIsEditProfileOpen(true)}
              className="rounded-lg border border-[#d8e5dc] px-3 py-1.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Edit
            </button>
          </div>

          {isLoading ? (
            <Text size="sm" className="mt-4 text-stone-600">
              Loading your profile...
            </Text>
          ) : error ? (
            <Text size="sm" className="mt-4 text-red-600">
              {error}
            </Text>
          ) : user ? (
            <div className="mt-5 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-800"
              >
                {username.charAt(0).toUpperCase() || "?"}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-stone-900">
                  {username || "Username not set"}
                </p>
                <p className="truncate text-sm text-stone-600">
                  {user.email || "Email unavailable"}
                </p>
              </div>
            </div>
          ) : (
            <Text size="sm" className="mt-4 text-stone-600">
              Sign in to view your profile.
            </Text>
          )}
        </section>

        <section className="card border-[#dce8df] bg-white">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-stone-900">Usage</h2>
            <button
              type="button"
              className="rounded-lg border border-[#d8e5dc] px-3 py-1.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Upgrade
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {["Tokens", "Storage", "Plan"].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#e5ece7] bg-[#f8fcf9] p-4"
              >
                <p className="text-sm font-medium text-stone-600">{item}</p>
                <p className="mt-2 font-semibold text-stone-900">No data</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-auto border-t border-[#e5ece7] pt-5">
          {logoutError ? (
            <Text size="sm" className="mb-3 text-red-600">
              {logoutError}
            </Text>
          ) : null}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center justify-between rounded-xl border border-transparent bg-white px-3 py-2 text-sm font-bold text-stone-600 transition hover:border-[#d7e1da] hover:bg-[#fbfdfc] hover:text-stone-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 opacity-50"
            >
              <path
                fillRule="evenodd"
                d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
      {isEditProfileOpen ? (
        <EditProfile
          onClose={() => setIsEditProfileOpen(false)}
          onProfileUpdated={handleProfileUpdated}
        />
      ) : null}
    </>
  );
}