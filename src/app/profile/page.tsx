import { ProfileClient } from './ProfileClient';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">我的海报</h1>
          <p className="text-gray-500 mt-2">管理您生成的海报和历史记录</p>
        </div>
        <Link href="/create">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            生成新海报
          </button>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
        <ProfileClient />
      </div>
    </div>
  );
}
