"use client";

import { useEffect } from "react";
import { Text } from "@/components/ui/Text";
import { useHeader } from "@/components/layout/HeaderContext";

export default function SettingsPage() {
  const { setTitle } = useHeader();

  useEffect(() => {
    setTitle("Settings");
  }, [setTitle]);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Notification Settings */}
      <section className="card border-[#dce8df] bg-white">
        <h2 className="text-xl font-semibold text-stone-900">Notifications</h2>
        <div className="mt-4 divide-y divide-[#e5ece7]">
          {[
            {
              title: "Task completion",
              description: "Get notified when a task is finished.",
            },
            {
              title: "New updates",
              description:
                "Get notified of new updates based on your interests.",
            },
          ].map((notification) => (
            <div
              key={notification.title}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div>
                <h3 className="font-semibold text-stone-900">
                  {notification.title}
                </h3>
                <Text size="sm" className="mt-1 text-stone-600">
                  {notification.description}
                </Text>
              </div>
              <span className="shrink-0 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                Unavailable
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Theme Settings */}
      <section className="card border-[#dce8df] bg-white">
        <h2 className="text-xl font-semibold text-stone-900">Theme</h2>
        <div className="mt-4 divide-y divide-[#e5ece7]">
          {[
            {
              title: "Light mode",
              description: "Works best in bright environments.",
            },
            {
              title: "Dark mode",
              description: "Works best in low-light environments.",
            },
          ].map((theme) => (
            <div
              key={theme.title}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div>
                <h3 className="font-semibold text-stone-900">
                  {theme.title}
                </h3>
                <Text size="sm" className="mt-1 text-stone-600">
                  {theme.description}
                </Text>
              </div>
              <span className="shrink-0 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                Unavailable
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
