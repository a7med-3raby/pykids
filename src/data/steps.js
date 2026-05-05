export const steps = [
  {
    id: 1,
    title: "أول أمر: print()",
    description: "دالة print() تطبع النص على الشاشة. مثال: print('مرحبا') ستظهر: مرحبا",
    codeExample: "print('مرحباً بالعالم!')\nprint(42)",
    image: "/assets/image/step1.jpg"
  },
  {
    id: 2,
    title: "المتغيرات",
    description: "المتغير هو صندوق نضع فيه قيمة. مثال: name = 'أحمد' يعني المتغير name يحتوي على 'أحمد'",
    codeExample: "الاسم = 'أحمد'\nالعمر = 10\nprint(الاسم)",
    image: "/assets/image/step2.jpg"
  },
  {
    id: 3,
    title: "أنواع البيانات",
    description: "بايثون تعرف أنواع مختلفة: الأرقام الصحيحة (int)، الأرقام العشرية (float)، النصوص (str)، والقيم المنطقية (bool)",
    codeExample: "العدد = 25      # int\nالdean = 3.14   # float\nالنص = 'مرحبا'   # str",
    image: "/assets/image/step3.jpg"
  },
  {
    id: 4,
    title: "العمليات الحسابية",
    description: "بايثون تحل المسائل الرياضية! الجمع (+)، الطرح (-)، الضرب (*)، القسمة (/)، الأس (**)",
    codeExample: "print(10 + 5)   # 15\nprint(2 ** 3)   # 8",
    image: "/assets/image/step4.jpg"
  },
  {
    id: 5,
    title: "النصوص",
    description: "النص في بايثون يوضع بين علامات تنصيص. يمكنك دمج النصوص وتكرارها وطولها",
    codeExample: "الاسم = 'أحمد'\nprint('مرحبا ' + الاسم)\nprint(len(الاسم))",
    image: "/assets/image/step5.jpg"
  },
  {
    id: 6,
    title: "جملة if",
    description: "جملة if تعني 'إذا'. مثال: if score > 10: print('نجحت!')",
    codeExample: "العمر = 15\nif العمر >= 18:\n    print('بالغ')",
    image: "/assets/image/step6.jpg"
  },
  {
    id: 7,
    title: "حلقة for",
    description: "حلقة for تكرر الأمر عدة مرات. for i in range(5):print(i) تطبع 0,1,2,3,4",
    codeExample: "for i in range(5):\n    print(i)",
    image: "/assets/image/step7.jpg"
  },
  {
    id: 8,
    title: "القوائم",
    description: "القائمة تجمع أشياء كثيرة: fruits = ['تفاح', 'موز', 'برتقال']",
    codeExample: "الفواكه = ['تفاح', 'موز']\nprint(الفواكه[0])  # تفاح",
    image: "/assets/image/step8.jpg"
  },
  {
    id: 9,
    title: "الدوال",
    description: "الدالة هي مجموعة أوامر معا. def greet(): print('مرحبا!') ثم نستدعيها بـ greet()",
    codeExample: "def greet(name):\n    print(f'مرحبا {name}!')\ngreet('أحمد')",
    image: "/assets/image/step9.jpg"
  },
  {
    id: 10,
    title: "المشروع الأول",
    description: "هيا نصنع لعبة تخمين! الكمبيوتر يختار رقم وأنت تحاول تخمينه",
    codeExample: "import random\nnum = random.randint(1, 10)\nprint(num)",
    image: "/assets/image/step10.jpg"
  }
];