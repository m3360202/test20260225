"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export function FakeLoginDialog({ onClose }: { onClose: () => void }) {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    login(email);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl relative animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold text-center mb-2">欢迎回来</h2>
        <p className="text-center text-gray-500 mb-6 text-sm">
          登录即可下载无水印高清海报。
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
            <Input 
              type="email" 
              placeholder="demo@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>
          
          <Button type="submit" className="w-full h-11 text-base">
            使用邮箱继续
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">或者使用以下方式继续</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => { login('google_user@demo.com'); onClose(); }}
              className="w-full"
            >
              Google
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => { login('apple_user@demo.com'); onClose(); }}
              className="w-full"
            >
              Apple
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
