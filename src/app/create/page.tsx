"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuthStore } from '@/store/useAuthStore';
import { FakeLoginDialog } from '@/components/FakeLoginDialog';
import { Loader2, Download, Share2, Mail } from 'lucide-react';

export default function CreatePosterPage() {
  const [type, setType] = useState<'hiring' | 'work'>('hiring');
  const [style, setStyle] = useState<'flat' | 'bold' | 'professional'>('professional');
  const [formData, setFormData] = useState({
    title: '',
    salary: '',
    name: '',
    skills: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  
  const [showLogin, setShowLogin] = useState(false);
  const user = useAuthStore(state => state.user);
  const addPoster = useAuthStore(state => state.addPoster);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/generate-poster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          style,
          promptData: formData
        })
      });
      
      if (!res.ok) throw new Error('生成失败或已超时');
      
      const data = await res.json();
      setGeneratedUrl(data.imageUrl);
      
      // Save to store if user is logged in
      if (user) {
        addPoster({
          id: `p_${Date.now()}`,
          imageUrl: data.imageUrl,
          createdAt: Date.now(),
          promptData: formData
        });
      }
    } catch (err: any) {
      setError(err.message || '网络错误，请重试。');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!user) {
      setShowLogin(true);
      return;
    }
    
    // Fake direct download trigger via a tag
    if (generatedUrl) {
      const a = document.createElement('a');
      a.href = generatedUrl;
      a.download = `AI-Poster-${Date.now()}.jpg`;
      a.target = "_blank";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      // Also ensure it is saved in history if it wasn't saved at generation time
      // (e.g. they generated it as guest, then logged in to download)
      const state = useAuthStore.getState();
      const existing = state.posters.find(p => p.imageUrl === generatedUrl);
      if (!existing && state.user) {
        state.addPoster({
          id: `p_${Date.now()}`,
          imageUrl: generatedUrl,
          createdAt: Date.now(),
          promptData: formData
        });
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left Column: Form */}
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">生成您的专属海报</h1>
          <p className="text-gray-500">填写下方详细信息，让 AI 为您设计。</p>
        </div>
        
        <form onSubmit={handleGenerate} className="space-y-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          {/* Type Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">海报类型...</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setType('hiring')}
                className={`p-4 border rounded-xl text-center transition-all ${
                  type === 'hiring' 
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-gray-200 hover:border-blue-300 text-gray-600'
                }`}
              >
                Hiring (招聘)
              </button>
              <button
                type="button"
                onClick={() => setType('work')}
                className={`p-4 border rounded-xl text-center transition-all ${
                  type === 'work' 
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-gray-200 hover:border-blue-300 text-gray-600'
                }`}
              >
                Looking for Work (求职)
              </button>
            </div>
          </div>

          {/* Dynamic Inputs */}
          <div className="space-y-4">
            {type === 'hiring' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title (招聘职位)</label>
                  <Input 
                    required 
                    placeholder="例如：高级前端开发工程师" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Details (薪资范围及要求)</label>
                  <Textarea 
                    placeholder="例如：10k - 15k / 月，要求..." 
                    value={formData.salary}
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                    className="min-h-[120px]"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name (您的姓名)</label>
                  <Input 
                    required 
                    placeholder="例如：张三" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Top Skills (核心技能与经历)</label>
                  <Textarea 
                    required 
                    placeholder="例如：精通 React, Node.js, UI/UX 等。描述您的过往经历..." 
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    className="min-h-[120px]"
                  />
                </div>
              </>
            )}
          </div>

          {/* Style Selection */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700">Art Style (海报风格)</label>
            <div className="grid grid-cols-3 gap-3">
              {(['flat', 'bold', 'professional'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStyle(s)}
                  className={`py-2 px-3 border rounded-lg text-sm capitalize transition-all ${
                    style === s 
                      ? 'border-blue-600 bg-blue-50 text-blue-700' 
                      : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  {s === 'flat' ? '扁平化' : s === 'bold' ? '大胆前卫' : '专业商务'}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-start gap-2">
              <span className="shrink-0 font-bold">错误:</span> {error}
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-medium shadow-md"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                AI 正在努力生成中...
              </>
            ) : (
              'Create My Poster (生成我的海报)'
            )}
          </Button>
        </form>
      </div>

      {/* Right Column: Preview Area */}
      <div className="relative sticky top-24 flex flex-col">
        <div className="w-full max-w-sm mx-auto aspect-[3/4] bg-gray-100 rounded-3xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center overflow-hidden shadow-inner">
          
          {loading ? (
            <div className="text-center text-gray-500 animate-pulse space-y-4">
              <Loader2 className="w-12 h-12 animate-spin mx-auto text-blue-500" />
              <p>正在召唤创意 AI...</p>
            </div>
          ) : generatedUrl ? (
            <div className="relative w-full h-full group">
              <img 
                src={generatedUrl} 
                alt="Generated AI Poster" 
                className="w-full h-full object-cover"
              />
              
              {/* Watermark for Guests */}
              {!user && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                  <div className="transform -rotate-45 text-white/50 text-5xl font-black uppercase tracking-widest drop-shadow-lg">
                    请登录下载无水印版
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-gray-400 text-center px-8">
              <div className="w-20 h-20 bg-gray-200 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p>您生成的海报将在这里展示。</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {generatedUrl && !loading && (
          <div className="mt-6 flex flex-col gap-4 w-full max-w-sm mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" variant="outline" className="flex-1 gap-2 border-gray-300 shadow-sm" onClick={() => alert('分享链接已复制到剪贴板！')}>
                <Share2 className="w-4 h-4" />
                Share Link(分享链接)
              </Button>
              <Button size="lg" variant="outline" className="flex-1 gap-2 border-gray-300 shadow-sm" onClick={() => alert('长按上方图片即可保存到手机。')}>
                <Download className="w-4 h-4" />
                Save to Phone(长按保存)
              </Button>
              <Button size="lg" variant="outline" className="flex-1 gap-2 border-gray-300 shadow-sm" onClick={() => alert('已调起邮件发送客户端！')}>
                <Mail className="w-4 h-4" />
                Send to Email(发送邮箱)
              </Button>
            </div>
            
            <div className="flex flex-col gap-2">
              <Button 
                size="lg" 
                variant="default" 
                className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md text-base h-14 rounded-xl"
                onClick={handleDownload}
              >
                <Download className="w-5 h-5" />
                选择下载高清无水印版
              </Button>
              
              <Button 
                variant="ghost" 
                className="w-full text-gray-500 hover:text-gray-700"
                onClick={() => {
                  alert('流程结束，保留预览海报本地缓存。');
                }}
              >
                放弃下载
              </Button>
            </div>
          </div>
        )}
      </div>

      {showLogin && (
        <FakeLoginDialog onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}
