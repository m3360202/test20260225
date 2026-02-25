"use client";

import AppHeader from '@/components/AppHeader';

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <AppHeader />
      <main className="flex-1 w-full">{children}</main>
    </div>
  );
}
