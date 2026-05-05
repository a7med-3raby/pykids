"use client";

import StepCard from "@/components/StepCard";

const lessonSteps = [
  {
    id: 1,
    title: "أول أمر في بايثون: print()",
    description: "دالة print() هي أول أمر ستتعلمه في بايثون. تقوم هذه الدالة بطباعة (إظهار) أي نص أو رقم على الشاشة. تخيلها مثل أن تسأل بايثون: 'أريد أن تقول شيئاً للمستخدم'.",
    codeExample: `# مثال على استخدام print()
print("مرحباً بالعالم!")
print("أنا أتعلم بايثون")

# يمكنك طباعة الأرقام أيضاً
print(42)
print(3.14)

# يمكنك الطباعة بدون أقواس في بايثون 3
print "مرحبا"  # خطأ!`,
    image: "/assets/image/print-hello-world.png"
  },
  {
    id: 2,
    title: "المتغيرات: صناديق الذاكرة السحرية",
    description: "المتغير هو مثل صندوق صغير نضع فيه قيمة ونعطيه اسم. في بايثون، المتغير يتذكر القيمة التي وضعناها فيه ونستطيع استخدامها لاحقاً. يمكنك تخيله مثل علبة مسمية نحتفظ فيها بشيء مخصص.",
    codeExample: `# إنشاء متغيرات
الاسم = "أحمد"
العمر = 10
الطول = 1.45

# طباعة المتغيرات
print(الاسم)  # سيظهر: أحمد
print(العمر)   # سيظهر: 10

# المتغيرات تتغير
العمر = 11
print(العمر)  # سيظهر: 11`,
    image: "/assets/image/variables-boxes.png"
  },
  {
    id: 3,
    title: "أنواع البيانات: ما الذي يمكن حفظه؟",
    description: "بايثون تعرف أنواع مختلفة من البيانات. الأرقام الصحيحة مثل 1، 2، 3، الأرقام العشرية مثل 3.14، النصوص مثل 'مرحبا'، والقيم المنطقية True/False. كل نوع له استخدام مختلف.",
    codeExample: `# أنواع البيانات الأساسية
العدد_الصحيح = 25          # int - integer
العدد_العشري = 3.14        # float - decimal
النص = "مرحبا بالعالم!"     # str - string
صحيح_أو_خطأ = True          # bool - boolean

print(type(العدد_الصحيح))   # <class 'int'>
print(type(العدد_العشري))   # <class 'float'>`,
    image: "/assets/image/data-types.png"
  },
  {
    id: 4,
    title: "العمليات الحسابية: الآلة الحاسبة",
    description: "بايثون يمكنها حل المسائل الرياضية بسهولة! تستطيع استخدام العمليات الأساسية: الجمع (+)، الطرح (-)، الضرب (*)، والقسمة (/). هناك أيضاً القسمة الصحيحة (//) والباقي (%) والتربيع (**).",
    codeExample: `# العمليات الحسابية
print(10 + 5)   # 15 - الجمع
print(10 - 3)   # 7 - الطرح
print(4 * 3)    # 12 - الضرب
print(15 / 3)   # 5.0 - القسمة
print(17 // 5)  # 3 - القسمة الصحيحة
print(17 % 5)   # 2 - باقي القسمة
print(2 ** 4)   # 16 - الأس`,
    image: "/assets/image/math-operations.png"
  },
  {
    id: 5,
    title: "النصوص: اللعب بالكلمات",
    description: "النصوص في بايثون هي سلاسل من الأحرف محاطة بعلامات تنصيص. يمكنك دمج النصوص مع بعضها، معرفة طول النص، تحويله لحروف كبيرة أو صغيرة، واستخراج أجزاء منه.",
    codeExample: `# النصوص في بايثون
الاسم = "أحمد"
التحية = 'مرحباً'

# دمج النصوص
الرسالة = التحية + " " + الاسم
print(الرسالة)  # مرحباً أحمد

# طول النص
print(len(الاسم))  # 4

# تحويل الحالة
print(الاسم.upper())  # أحمد

# تكرار النص
print("🐍" * 3)  # 🐍🐍🐍`,
    image: "/assets/image/string-operations.png"
  },
  {
    id: 6,
    title: "اتخاذ القرارات: جمل if",
    description: "جملة if تسمح لك باتخاذ قرارات في البرنامج. إذا تحقق شرط معين، يتم تنفيذ كود معين. يمكنك استخدام elif لشرط ثاني وelse للشرط الأخير عند عدم تحقق أي شرط.",
    codeExample: `# جمل اتخاذ القرار
العمر = 15

if العمر >= 18:
    print("أنت بالغ")
elif العمر >= 13:
    print("أنت مراهق")
else:
    print("أنت طفل")

# مقارنة الأرقام
النتيجة = 85
if النتيجة >= 90:
    print("ممتاز!")
elif النتيجة >= 75:
    print("جيد جداً")
else:
    print("حاول مرة أخرى")`,
    image: null
  },
  {
    id: 7,
    title: "التكرار: حلقة for",
    description: "حلقة for تكرر أمراً أو مجموعة أوامر عدة مرات. نستخدمها عندما نعرف عدد التكرارات مسبقاً. النطاق range() يعطينا سلسلة من الأرقام للتكرار عليها.",
    codeExample: `# حلقة for للتكرار
for رقم in range(5):
    print(رقم)  # 0, 1, 2, 3, 4

# التكرار على نص
الاسم = "بايثون"
for حرف in الاسم:
    print(حرف)

# استخدام enumerate للحصول على الترتيب
for ترتيب, حرف in enumerate(الاسم):
    print(f"{ترتيب + 1}. {حرف}")`,
    image: null
  },
  {
    id: 8,
    title: "القوائم: مجموعة من العناصر",
    description: "القائمة هي طريقة لتنظيم عدة عناصر في مكان واحد. يمكن أن تحتوي على أرقام، نصوص، أو أي نوع آخر. يمكنك إضافة عناصر، إزالتها، والوصول لأي عنصر باستخدام رقمه.",
    codeExample: `# إنشاء قوائم
الفواكه = ["تفاح", "موز", "برتقال", "عنب"]
الأرقام = [1, 2, 3, 4, 5]

# الوصول للعناصر
print(الفواكه[0])   # تفاح (العنصر الأول)
print(الفواكه[-1])  # عنب (الأخير)

# إضافة عنصر
الفواكه.append("كيوي")

# التكرار على القائمة
for فاكهة in الفواكه:
    print(f"أنا أحب: {فاكهة}")`,
    image: null
  },
  {
    id: 9,
    title: "الدوال: أوامر خاصة بنا",
    description: "الدالة هي كتلة كود لها اسم خاص بها. نستدعيها باسمها عندما نريد إعادة استخدام نفس الكود عدة مرات بدون كتابة كل مرة. يمكننا أيضاً إعطائها بيانات تعمل عليها.",
    codeExample: `# إنشاء دالة
def say_hello():
    print("مرحباً!")

# استدعاء الدالة
say_hello()
say_hello()

# دالة مع مدخلات
def greet(name):
    print(f"مرحباً {name}!")

greet("أحمد")  # مرحباً أحمد!
greet("فاطمة")  # مرحباً فاطمة!

# دالة ترجع قيمة
def sum(a, b):
    return a + b

result = sum(5, 3)
print(result)  # 8`,
    image: null
  },
  {
    id: 10,
    title: "المشروع الأول: لعبة تخمين",
    description: "هيا نصنع أول لعبة حقيقية! لعبة التخمين: الكمبيوتر يختار رقم عشوائي وأنت تحاول تخمينه. في كل مرة يعطيك تلميح: أكبر أو أصغر. محتاجة تطبيق كل ما تعلمته!",
    codeExample: `# لعبة التخمين
import random

الرقم_السر = random.randint(1, 10)
print("تخيل رقم بين 1 و 10")

for المحاولة in range(3):
    guess = int(input("تخمينك: "))
    
    if guess == الرقم_السر:
        print("🎉 أحسنت! وجدت الرقم!")
        break
    elif guess < الرقم_السر:
        print("⬆️ أكبر!")
    else:
        print("⬇️ أصغر!")
else:
    print(f"😢 انتهت المحاولات! الرقم كان {الرقم_السر}")`,
    image: null
  }
];

export default function LessonPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-python-yellow to-python-orange rounded-full text-white font-bold mb-6">
            📚 10 دروس تفاعلية
          </div>
          <h1 className="text-4xl lg:text-6xl font-black text-slate-800 dark:text-white mb-6">
            🐍 رحلة تعلّم بايثون
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            ابدأ رحلتك في عالم البرمجة من الصفر! كل درس يبني على ما قبله.
          </p>
        </div>

        <div className="mb-12 p-6 bg-gradient-to-r from-python-blue to-deep-purple rounded-3xl text-white">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <span className="text-5xl">🎯</span>
              <div>
                <h3 className="text-xl font-bold">هدفك</h3>
                <p className="text-white/80">إكمال جميع الدروس وبناء أول لعبة</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="px-4 py-2 bg-white/20 rounded-xl font-bold">✅ 0/10</span>
              <span className="px-4 py-2 bg-python-yellow text-slate-900 rounded-xl font-bold">🏆 0 نقطة</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {lessonSteps.map((step) => (
            <StepCard
              key={step.id}
              stepNumber={step.id}
              title={step.title}
              description={step.description}
              codeExample={step.codeExample}
              image={step.image}
              video={null}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-gradient-to-r from-python-green to-playful-cyan rounded-3xl text-white">
            <h3 className="text-2xl font-black mb-4">🎉 أكملت كل الدروس!</h3>
            <p className="text-white/80 mb-6">يمكنك الآن البدء في بناء مشاريع حقيقية!</p>
            <a href="/quiz" className="inline-flex items-center gap-3 bg-white text-python-blue font-bold py-4 px-8 rounded-full hover:scale-105 transition-transform">
              <span>اختبر معلوماتك!</span>
              <span className="text-2xl">🎮</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}