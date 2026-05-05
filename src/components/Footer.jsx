"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-python-blue via-deep-purple to-python-blue dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-4">
          
          <div className="md:col-span-2 text-right">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-python-yellow to-python-orange flex items-center justify-center text-2xl">
                🐍
              </div>
              <span className="text-2xl font-black">باي كيدز</span>
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              منصة تعليمية عربية تهدف لتعليم الأطفال البرمجة بلغة بايثون من خلال ألعاب تفاعلية ومغامرات ممتعة. كل درس هو مغامرة جديدة!
            </p>
            <div className="flex gap-4 justify-end">
              <span className="text-3xl hover:scale-125 transition-transform cursor-pointer">🎮</span>
              <span className="text-3xl hover:scale-125 transition-transform cursor-pointer">🎨</span>
              <span className="text-3xl hover:scale-125 transition-transform cursor-pointer">🚀</span>
            </div>
          </div>

          <div className="text-right">
            <h4 className="text-lg font-black mb-6 text-python-yellow">روابط سريعة</h4>
            <ul className="space-y-3">
              {[
                { name: "الرئيسية", href: "/" },
                { name: "دروس بايثون", href: "/lesson" },
                { name: "اختبر نفسك", href: "/quiz" },
                { name: "عن المشروع", href: "/about" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-python-yellow transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-right">
            <h4 className="text-lg font-black mb-6 text-python-yellow">نصائح سريعة</h4>
            <div className="bg-white/10 rounded-2xl p-4">
              <p className="text-white/80 text-sm leading-relaxed">
                💡 تعلّم البرمجة مثل لعبتك المفضلة - خطوة بخطوة،Level بهدوء!
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 text-center">
          <p className="text-white/60">
            © {currentYear} باي كيدز - جميع الحقوق محفوظة 🎮
          </p>
        </div>
      </div>
    </footer>
  );
}