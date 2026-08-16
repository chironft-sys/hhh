'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { register, isLoading } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    try {
      await register(username, email, password);
      router.push('/');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark">
      <Navbar />
      <div className="container flex items-center justify-center py-20">
        <div className="w-full max-w-md">
          <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-indigo-500/20">
            <h1 className="text-3xl font-bold text-white mb-6 text-center">إنشاء حساب</h1>
            
            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-2 rounded-lg mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white mb-2">اسم المستخدم</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full bg-slate-700/50 border border-indigo-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition"
                  placeholder="username"
                />
              </div>

              <div>
                <label className="block text-white mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-slate-700/50 border border-indigo-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-white mb-2">كلمة المرور</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-700/50 border border-indigo-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-white mb-2">تأكيد كلمة المرور</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-slate-700/50 border border-indigo-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-bold py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50"
              >
                {isLoading ? 'جاري التسجيل...' : 'إنشاء حساب'}
              </button>
            </form>

            <p className="text-center text-gray-400 mt-4">
              لديك حساب بالفعل؟ 
              <a href="/login" className="text-indigo-400 hover:text-indigo-300 ml-1">
                تسجيل الدخول
              </a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
