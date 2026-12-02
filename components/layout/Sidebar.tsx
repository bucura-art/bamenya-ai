"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import appIcon from "@/app/app-icon.png";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";
import { useCreateConversation } from "@/components/chat/useCreateConversation";

const navItems = [
  { href: "/dashboard?tab=chats", label: "Chats", key: "chats" },
  { href: "/settings", label: "Settings", key: "settings" },
  { href: "/account", label: "Account", key: "account" },
  { href: "/feedback", label: "Feedback", key: "feedback" },
];

type SidebarProps = {
  onDismiss?: () => void;
  closeOnSelect?: boolean;
};

function SidebarContent({
  onDismiss,
  closeOnSelect,
}: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { createConversation, isCreating, error } = useCreateConversation();
  const currentTab = searchParams.get("tab");

  const handleNavClick = () => {
    if (closeOnSelect && onDismiss) {
      onDismiss();
    }
  };

  return (
    <aside className="flex h-full flex-col overflow-y-auto border-r border-[#d9e4dc] bg-[#f8fcf9] p-4 lg:bg-linear-to-b lg:from-white lg:to-[#f4fbf7]">
      <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-6 flex justify-center bg-[#f8fcf9] px-4 pt-4 lg:bg-white/80 lg:backdrop-blur-md">
        <div className="flex flex-col items-center text-center">
          <Image
            src={appIcon}
            alt=""
            aria-hidden="true"
            width={80}
            height={80}
            className="h-20 w-20 rounded-full object-cover"
          />
          <h2 className="mt-2 truncate text-2xl font-bold leading-none text-stone-900 lg:text-3xl">
            BAMENYA
          </h2>
          <Text size="sm" className="mt-1 text-stone-700">
            Workspace
          </Text>
        </div>
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close sidebar"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d8e5dc] bg-white text-stone-700 transition hover:border-emerald-300 hover:text-emerald-700"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
            </svg>
          </button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive =
            (item.href.includes("?tab=") && item.key === currentTab) ||
            (!item.href.includes("?tab=") && pathname.startsWith(item.href)) ||
            (item.key === "chats" && pathname.startsWith("/chat/"));

          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={handleNavClick}
              className={cn(
                "flex items-center justify-between rounded-xl border px-3 py-2 text-sm font-bold transition",
                isActive
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : "border-transparent bg-white text-stone-600 hover:border-[#d7e1da] hover:bg-[#fbfdfc] hover:text-stone-900",
              )}
            >
              <span>{item.label}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 opacity-50"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          );
        })}

      </nav>

      <div className="mt-6 border-t border-[#e5ece7] pt-5">
        <button
          type="button"
          onClick={() => createConversation()}
          disabled={isCreating}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isCreating ? "Creating..." : "Start New Chat"}
        </button>
        {error ? (
          <Text size="sm" className="mt-2 text-red-600">
            {error}
          </Text>
        ) : null}
      </div>
    </aside>
  );
}

export default function Sidebar(props: SidebarProps) {
  return (
    <Suspense fallback={<aside className="h-full min-h-400px border-r border-[#d9e4dc] bg-white" />}>
      <SidebarContent {...props} />
    </Suspense>
  );
}
