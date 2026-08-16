'use client';

export default function Footer() {
  return (
    <footer className="border-t border-indigo-500/20 mt-20 py-12 bg-slate-900/50">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">عن المتجر</h4>
            <p className="text-gray-400 text-sm">متجر متخصص في بيع بوتات وخدمات اشتراك حصرية</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">الفئات</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li><a href="#" className="hover:text-indigo-400 transition">البوتات</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">الاشتراكات</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">العروض</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">الدعم</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li><a href="#" className="hover:text-indigo-400 transition">تواصل معنا</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">سياسة الخصوصية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">تابعنا</h4>
            <div className="flex gap-4">
              <a href="#" className="text-indigo-400 hover:text-indigo-300 transition text-2xl">f</a>
              <a href="#" className="text-indigo-400 hover:text-indigo-300 transition text-2xl">𝕏</a>
              <a href="#" className="text-indigo-400 hover:text-indigo-300 transition text-2xl">📧</a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 StoreHub. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
