'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="container py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            متجر البوتات والاشتراكات
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          احصل على أفضل بوتات Discord و Telegram واشتراكات حصرية بأسعار تنافسية
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-bold rounded-lg hover:opacity-90 transition"
          >
            تصفح المنتجات
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-indigo-500 text-indigo-400 font-bold rounded-lg hover:bg-indigo-500/10 transition"
          >
            تعرف على المزيد
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {[
          { icon: '🚀', title: 'سريع وآمن', desc: 'تسليم فوري وآمن' },
          { icon: '💎', title: 'جودة عالية', desc: 'منتجات احترافية مميزة' },
          { icon: '🛡️', title: 'ضمان', desc: 'دعم فني 24/7' },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ translateY: -5 }}
            className="bg-slate-800/50 backdrop-blur-lg rounded-lg p-6 border border-indigo-500/20 text-center"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
