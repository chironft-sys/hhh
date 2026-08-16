'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-indigo-500/20">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          🛍️ StoreHub
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-300 hover:text-indigo-400 transition">
            الرئيسية
          </Link>
          <Link href="/?category=bots" className="text-gray-300 hover:text-indigo-400 transition">
            البوتات
          </Link>
          <Link href="/?category=subscriptions" className="text-gray-300 hover:text-indigo-400 transition">
            الاشتراكات
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {mounted && user ? (
            <>
              <span className="text-indigo-400">{user.username}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition"
              >
                تسجيل الخروج
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-4 py-2 text-indigo-400 hover:text-indigo-300 transition">
                دخول
              </Link>
              <Link href="/register" className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition">
                تسجيل
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-indigo-400 text-2xl"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800/50 border-t border-indigo-500/20 p-4 space-y-3">
          <Link href="/" className="block text-gray-300 hover:text-indigo-400 transition">
            الرئيسية
          </Link>
          <Link href="/?category=bots" className="block text-gray-300 hover:text-indigo-400 transition">
            البوتات
          </Link>
          <Link href="/?category=subscriptions" className="block text-gray-300 hover:text-indigo-400 transition">
            الاشتراكات
          </Link>
          {mounted && user ? (
            <button
              onClick={logout}
              className="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition"
            >
              تسجيل الخروج
            </button>
          ) : (
            <>
              <Link href="/login" className="block px-4 py-2 text-center text-indigo-400 hover:text-indigo-300 transition">
                دخول
              </Link>
              <Link href="/register" className="block px-4 py-2 text-center bg-gradient-to-r from-indigo-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition">
                تسجيل
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
