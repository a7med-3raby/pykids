"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="flex-1">
              <div className="relative">
                <div className="w-80 h-80 mx-auto bg-gradient-to-br from-python-yellow via-python-orange to-playful-red rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-9xl">🐍</div>
                    <div className="text-white font-black text-2xl mt-4">PyKids</div>
                  </div>
                </div>
                
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-python-blue rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                  🎮
                </div>
                <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-python-green rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                  ⭐
                </div>
              </div>
            </div>

            <div className="flex-1 text-right">
              <div className="inline-block px-4 py-2 bg-python-blue/10 text-python-blue rounded-full font-bold mb-6">
                💡 من نحن
              </div>
              <h1 className="text-4xl lg:text-5xl font-black text-slate-800 dark:text-white mb-6">
                باي كيدز
                <span className="text-python-orange">؟</span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                منصة عربية تعليمية تهدف لجعل تعلم البرمجة ممتعاُ وسهلاً للأطفال. نؤمن بأن كل طفل يستطيع أن يصبح مبرمجاً صغيراً!
              </p>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <div className="text-3xl font-black text-python-blue">+1000</div>
                  <div className="text-sm text-slate-500">متعلم</div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <div className="text-3xl font-black text-python-green">+50</div>
                  <div className="text-sm text-slate-500">درس</div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <div className="text-3xl font-black text-python-orange">100%</div>
                  <div className="text-sm text-slate-500">مجاني</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-slate-800 dark:text-white mb-16">
            🎯 لماذا باي كيدز؟
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎮",
                title: "تعلم بالألعاب",
                desc: "نحول كل درس لمغامرة ممتعة لضمان حفظ المعلومات",
                color: "from-python-yellow to-python-orange"
              },
              {
                icon: "👶",
                title: "مصمم للأطفال",
                desc: "محتوى بسيط وشرح واضح يناسب جميع الأعمار",
                color: "from-python-blue to-deep-purple"
              },
              {
                icon: "🌟",
                title: "نتائج سريعة",
                desc: "ستبني أول لعبة حقيقية خلال أول أسبوع!",
                color: "from-python-green to-playful-cyan"
              },
              {
                icon: "💰",
                title: "مجاني تماماً",
                desc: "لا يتطلب دفع أي مال - كل شيء مجاني!",
                color: "from-playful-pink to-playful-red"
              },
              {
                icon: "🏆",
                title: "شهادات إنجاز",
                desc: "احصل على شارات عند إكمال كل درس",
                color: "from-python-yellow to-python-green"
              },
              {
                icon: "🌍",
                title: "عربي 100%",
                desc: "محتوى كامل باللغة العربية",
                color: "from-deep-purple to-python-blue"
              },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 p-8 rounded-3xl text-right group hover:shadow-xl transition-all hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-3">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-python-blue via-deep-purple to-python-blue rounded-[3rem] p-12 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full text-[200px]">🐍</div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl font-black mb-6">ابدأ رحلتك الآن!</h2>
              <p className="text-xl text-white/80 mb-10 max-w-xl mx-auto">
                لا تنتظر - كل بطل برمجة بدأ من الصفر!
              </p>
              <div className="flex flex-wrap gap-6 justify-center">
                <Link href="/lesson" className="inline-flex items-center gap-3 bg-white text-python-blue font-black py-5 px-10 rounded-full text-xl hover:scale-105 transition-transform shadow-2xl">
                  <span>ابدأ التعلم!</span>
                  <span className="text-3xl">🐍</span>
                </Link>
                <Link href="/quiz" className="inline-flex items-center gap-3 bg-white/20 text-white font-black py-5 px-10 rounded-full text-xl hover:scale-105 transition-transform border-2 border-white/30">
                  <span>جرّب الاختبار!</span>
                  <span className="text-3xl">🎮</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-slate-800 dark:text-white mb-16">
            📅 كيف نعمل؟
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: "📚", title: "اختر الدرس", desc: "ابدأ بأي درس يناسبك" },
              { step: "2", icon: "🎓", title: "تعلم المفهوم", desc: "اقرأ وافهم الشرح البسيط" },
              { step: "3", icon: "⌨️", title: "جرب بنفسك", desc: "اكتب الكود وتعلم من الأخطاء" },
              { step: "4", icon: "🎮", title: "اختبر نفسك", desc: "أجب على الأسئلة واجمع النقاط" },
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-python-yellow to-python-orange flex items-center justify-center text-4xl shadow-lg mb-4">
                  {item.icon}
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-playful-red text-white font-black flex items-center justify-center text-sm">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}