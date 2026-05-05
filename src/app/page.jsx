import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen pt-24">
      
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 text-[150px]">🐍</div>
          <div className="absolute top-40 right-20 text-[100px]">🎮</div>
          <div className="absolute bottom-20 left-1/4 text-[120px]">🎨</div>
          <div className="absolute bottom-10 right-1/3 text-[80px]">🚀</div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="flex-1 text-right">
              <div className="inline-block px-4 py-2 bg-python-yellow/20 rounded-full text-python-orange font-bold mb-6">
                🎮 منصة ألعاب البرمجة الأولى عربياً
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-800 dark:text-white mb-6 leading-tight">
                تعلّم
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-python-yellow via-python-orange to-playful-red"> بايثون </span>
                <br />بالمغامرة!
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed max-w-xl mr-auto">
                انضم إلى مغامرة البرمجة الشيقة! تعلم لغة بايثون من الصفر من خلال دروس تفاعلية وألعاب ممتعة مصممة خصيصاً للأطفال.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-end">
                <Link href="/lesson" className="btn-primary flex items-center gap-3 text-xl">
                  <span>ابدأ المغامرة!</span>
                  <span className="text-2xl">🐍</span>
                </Link>
                <Link href="/quiz" className="btn-secondary flex items-center gap-3 text-xl">
                  <span>جرّب الاختبار</span>
                  <span className="text-2xl">🎮</span>
                </Link>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-python-yellow to-python-orange rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 bg-gradient-to-br from-python-yellow to-python-orange rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-9xl mb-2">🐍</div>
                    <div className="text-white font-black text-xl">Python</div>
                  </div>
                </div>
                
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-playful-cyan rounded-2xl flex items-center justify-center text-3xl shadow-lg animate-bounce">
                  🎮
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-python-green rounded-2xl flex items-center justify-center text-3xl shadow-lg animate-bounce" style={{animationDelay: '0.5s'}}>
                  ⭐
                </div>
                <div className="absolute top-1/2 -right-8 w-14 h-14 bg-bright-pink rounded-2xl flex items-center justify-center text-2xl shadow-lg animate-bounce" style={{animationDelay: '1s'}}>
                  🎨
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-slate-800 dark:text-white mb-16">
            🎯 ماذا ستتعلم؟
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "📝", title: "كتابة الأكواد", desc: "تعلم كيفية كتابة أوامر بايثون" },
              { icon: "🔢", title: "الأرقام", desc: "العمليات الحسابية الأساسية" },
              { icon: "📦", title: "المتغيرات", desc: "تخزين المعلومات في ذاكرة" },
              { icon: "🔄", title: "التكرار", desc: "تنفيذ أوامر متكررة" },
              { icon: "❓", title: "القرارات", desc: "اتخاذ القرارات البرمجية" },
              { icon: "📋", title: "القوائم", desc: "تنظيم البيانات بشكل منظم" },
              { icon: "🎮", title: "الألعاب", desc: "بناء ألعاب بسيطة" },
              { icon: "🌟", title: "الإبداع", desc: "تحويل أفكارك لحقيقة" },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 p-6 rounded-2xl text-right hover:shadow-xl transition-all hover:-translate-y-2">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-python-blue to-deep-purple rounded-[3rem] p-12 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full text-[200px] text-center">🐍</div>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-black mb-6">هل أنت مستعد للرحلة؟</h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                ابدأ الآن وتعلم البرمجة مع آلاف الأطفال العرب!
              </p>
              <Link href="/lesson" className="inline-flex items-center gap-4 bg-white text-python-blue font-black py-5 px-12 rounded-full text-xl hover:scale-105 transition-transform shadow-2xl">
                <span>ابدأ التعلم الآن!</span>
                <span className="text-3xl">🚀</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-slate-800 dark:text-white mb-12">
            ⭐ آراء المتعلمين
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "أحمد", age: 10, text: "أفضل منصة تعلمت فيها! صنعت أول لعبة لي بنفسي! 🎮", avatar: "👦" },
              { name: "فاطمة", age: 9, text: "الدروس ممتعة جداً وشرح بسيط أفهمه بسهولة 💡", avatar: "👧" },
              { name: "محمد", age: 11, text: "أصبحت أفهم كيف تعمل التطبيقات الآن! 😎", avatar: "🧑" },
            ].map((review, i) => (
              <div key={i} className="bg-gradient-to-br from-python-yellow/10 to-python-orange/10 dark:from-slate-700 dark:to-slate-800 p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-python-yellow to-python-orange flex items-center justify-center text-2xl">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white">{review.name}</h4>
                    <p className="text-sm text-slate-500">عمر {review.age} سنة</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}