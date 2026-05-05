"use client";

export default function StepCard({ stepNumber, title, description, image, video, codeExample }) {
  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100 dark:border-slate-700">
      
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-python-yellow via-python-orange to-playful-red"></div>
      
      <div className="p-8">
        <div className="flex items-start gap-6">
          
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-python-yellow to-python-orange flex items-center justify-center text-2xl font-black text-white shadow-lg group-hover:scale-110 transition-transform">
              {stepNumber}
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-4 group-hover:text-python-orange transition-colors">
              {title}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {description}
            </p>

            {codeExample && (
              <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
                <pre className="text-green-400 font-mono text-sm">{codeExample}</pre>
              </div>
            )}

            {image && (
              <div className="mt-6 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 p-8 text-center">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{}</p>
                <img 
                  src={image} 
                  alt={`رسم توضيحي لدرس: ${title} - يشرح المفهوم بطريقة بصرية للطفال`}
                  className="mx-auto rounded-xl mt-4 max-w-md"
                />
              </div>
            )}

            {video && (
              <div className="mt-6 rounded-2xl overflow-hidden bg-slate-900 aspect-video">
                <video 
                  src={video} 
                  controls 
                  className="w-full h-full object-cover"
                  poster={image}
                >
                  متصفحك لا يدعم الفيديو
                </video>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2 text-python-blue dark:text-python-yellow">
            <span className="text-sm font-bold">🐍 بايثون</span>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-python-green/10 text-python-green rounded-full text-xs font-bold">مبتدئ</span>
            <span className="px-3 py-1 bg-python-blue/10 text-python-blue rounded-full text-xs font-bold">أساسي</span>
          </div>
        </div>
      </div>
    </div>
  );
}