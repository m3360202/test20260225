"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, LogOut, History, PenTool } from 'lucide-react';
import { useState } from 'react';
import { FakeLoginDialog } from './FakeLoginDialog';

export default function AppHeader() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <header className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900 tracking-tight">
              ✨ AI 海报生成器
            </Link>

            <nav className="flex items-center gap-3">
              <Link href="/create">
                <Button variant="ghost" className="gap-2 text-sm font-medium">
                  <PenTool className="h-4 w-4" />
                  创作海报
                </Button>
              </Link>
              
              {user ? (
                <div className="flex items-center gap-3 ml-2 border-l pl-4">
                  <Link href="/profile">
                    <Button variant="ghost" className="gap-2 text-sm font-medium">
                      <History className="h-4 w-4" />
                      历史记录
                    </Button>
                  </Link>
                  <div className="hidden sm:flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    <img src={user.avatar_url} alt="头像" className="w-6 h-6 rounded-full bg-white" />
                    <span className="max-w-[120px] truncate font-medium">{user.full_name}</span>
                  </div>
                  <Button
                    variant="outline"
                    onClick={logout}
                    className="gap-2 ml-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                    size="sm"
                  >
                    <LogOut className="h-4 w-4" />
                    退出登录
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setShowLogin(true)} className="ml-2">
                  登录
                </Button>
              )}
            </nav>
          </div>
        </div>
      </header>
      
      {showLogin && (
        <FakeLoginDialog onClose={() => setShowLogin(false)} />
      )}
    </>
  );
}
