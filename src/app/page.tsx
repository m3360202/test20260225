import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ImageIcon } from 'lucide-react';

export default function RootPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-4">
      <div className="max-w-3xl text-center space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
          <ImageIcon className="w-8 h-8" />
        </div>
        
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          使用 AI <span className="text-blue-600">生成专业海报</span>
        </h1>
        
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          几秒钟内创建令人惊叹的招聘和求职海报。只需告诉我们您的需求，AI 将为您搞定一切。
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/create">
            <Button size="lg" className="h-14 px-8 text-lg gap-2 rounded-full shadow-lg hover:shadow-xl transition-all">
              开始生成
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
        
        <div className="pt-12 grid grid-cols-3 gap-8 text-center text-sm text-gray-500 border-t mt-12">
          <div>
            <div className="font-semibold text-gray-900 mb-1">游客模式</div>
            无需登录即可体验
          </div>
          <div>
            <div className="font-semibold text-gray-900 mb-1">高清画质</div>
            下载无水印原图
          </div>
          <div>
            <div className="font-semibold text-gray-900 mb-1">多种风格</div>
            扁平化、大胆与专业商务
          </div>
        </div>
      </div>
    </div>
  );
}
