"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { Download } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function ProfileClient() {
  const posters = useAuthStore(state => state.posters);
  const user = useAuthStore(state => state.user);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (mounted && !user) {
      router.push('/');
    }
  }, [user, router, mounted]);

  if (!mounted) return null;

  if (!user) {
    return <div className="p-8 text-center">请登录后查看您的个人中心。</div>;
  }

  if (posters.length === 0) {
    return (
      <div className="text-gray-500 space-y-4">
        <p className="text-lg">您还没有生成过海报。</p>
        <p className="text-sm text-gray-400">您生成的海报将会显示在这里。</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full text-left">
      {posters.map((poster) => (
        <div key={poster.id} className="group relative rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition">
          <div className="aspect-[3/4] w-full relative bg-gray-100">
            <img 
              src={poster.imageUrl} 
              alt="AI 生成的海报" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4 bg-white">
            <p className="font-medium text-sm text-gray-900 truncate">
              {poster.promptData?.title || poster.promptData?.name || '未命名海报'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {new Date(poster.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <a 
              href={poster.imageUrl} 
              download={`poster-${poster.id}.jpg`}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-white text-gray-900 rounded-full hover:bg-gray-100 hover:scale-105 transition transform"
              title="下载"
            >
              <Download className="w-5 h-5" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
