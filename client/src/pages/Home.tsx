import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Zap, Image as ImageIcon, BarChart3, Share2, Download, ArrowRight, Lightbulb, Rocket } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Sparkles,
      title: "إعادة صياغة ذكية",
      description: "أعد صياغة محتواك بأسلوب احترافي يناسب كل منصة",
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-pink-50",
    },
    {
      icon: ImageIcon,
      title: "توليد الصور",
      description: "إنشاء صور احترافية تلقائياً باستخدام الذكاء الاصطناعي",
      color: "from-purple-500 to-indigo-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: Zap,
      title: "سرعة فائقة",
      description: "معالجة فورية لمحتواك دون انتظار طويل",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
    },
    {
      icon: Share2,
      title: "منصات متعددة",
      description: "دعم مدونة، فيسبوك، إنستجرام، تويتر، لينكدإن",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: BarChart3,
      title: "لوحة تحكم",
      description: "تتبع جميع تحويلاتك وإدارة محتواك بسهولة",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
    },
    {
      icon: Download,
      title: "خيارات تصدير",
      description: "احفظ محتواك بصيغ متعددة (نص، صورة، PDF)",
      color: "from-red-500 to-pink-500",
      bgColor: "bg-red-50",
    },
  ];

  const platforms = [
    { name: "مدونة", emoji: "📝", color: "from-blue-500 to-blue-600" },
    { name: "فيسبوك", emoji: "👍", color: "from-blue-600 to-blue-700" },
    { name: "إنستجرام", emoji: "📸", color: "from-pink-500 to-purple-600" },
    { name: "تويتر", emoji: "🐦", color: "from-sky-400 to-sky-500" },
    { name: "لينكدإن", emoji: "💼", color: "from-blue-700 to-blue-800" },
    { name: "يوتيوب", emoji: "📺", color: "from-red-500 to-red-600" },
    { name: "ريديت", emoji: "🔗", color: "from-orange-500 to-orange-600" },
    { name: "كورا", emoji: "❓", color: "from-red-600 to-red-700" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Navigation */}
      <nav className="border-b border-slate-200/50 backdrop-blur-sm sticky top-0 z-50 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Content AI
            </span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-slate-600">مرحباً، {user?.name}</span>
                <Button 
                  onClick={() => setLocation("/editor")}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-0"
                >
                  الذهاب للمحرر <ArrowRight className="mr-2 h-4 w-4" />
                </Button>
              </>
            ) : (
              <Button 
                asChild
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-0"
              >
                <a href={getLoginUrl()}>
                  تسجيل الدخول
                </a>
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="mb-6 inline-block">
          <Badge className="bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 border-pink-200 hover:bg-pink-100">
            <Rocket className="h-3 w-3 mr-2" />
            🚀 الجيل الجديد من أدوات المحتوى
          </Badge>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent leading-tight">
          أعد صياغة محتواك للمنصات المختلفة
        </h1>
        
        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          استخدم قوة الذكاء الاصطناعي لتحويل مقالاتك وبوستاتك إلى محتوى احترافي مخصص لكل منصة بضغطة زر واحدة
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            size="lg"
            onClick={() => isAuthenticated ? setLocation("/editor") : window.location.href = getLoginUrl()}
            className="text-lg px-8 py-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all"
          >
            ابدأ الآن مجاناً <Sparkles className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-2 border-slate-300 hover:border-pink-500 hover:bg-pink-50"
          >
            اعرف المزيد
          </Button>
        </div>

        {/* Floating Cards Animation */}
        <div className="relative h-64 mb-12">
          <div className="absolute inset-0 flex items-center justify-center gap-4">
            {platforms.map((platform, idx) => (
              <div
                key={idx}
                className="animate-bounce"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`bg-gradient-to-br ${platform.color} rounded-2xl p-4 text-white shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-110`}>
                  <span className="text-4xl">{platform.emoji}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">المميزات الرئيسية</h2>
          <p className="text-lg text-slate-600">كل ما تحتاجه لإدارة محتواك بذكاء</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Card className={`p-8 h-full ${feature.bgColor} border-0 relative`}>
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className={`inline-block p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { number: "10K+", label: "مستخدم نشط" },
            { number: "1M+", label: "محتوى معاد صياغته" },
            { number: "99.9%", label: "معدل الرضا" },
          ].map((stat, idx) => (
            <Card key={idx} className="p-8 text-center border-0 bg-gradient-to-br from-white to-slate-50 shadow-lg hover:shadow-xl transition-all">
              <p className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </p>
              <p className="text-slate-600 font-medium">{stat.label}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 mb-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 p-12 md:p-20 shadow-2xl">
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
          
          <div className="relative z-10 text-center text-white">
            <Lightbulb className="h-16 w-16 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl font-bold mb-4">جاهز لتحويل محتواك؟</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              انضم إلى آلاف المحتوى كريتورز الذين يستخدمون Content AI Transformer لتحسين إنتاجيتهم وزيادة تفاعل جمهورهم
            </p>
            <Button
              size="lg"
              onClick={() => isAuthenticated ? setLocation("/editor") : window.location.href = getLoginUrl()}
              className="text-lg px-8 py-6 bg-white text-purple-600 hover:bg-slate-100 border-0 font-bold shadow-lg hover:shadow-xl transition-all"
            >
              ابدأ الآن مجاناً
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-slate-900 mb-4">عن التطبيق</h3>
              <p className="text-slate-600 text-sm">منصة ذكية لإعادة صياغة المحتوى والتكيف مع المنصات المختلفة</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-4">المميزات</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>إعادة صياغة ذكية</li>
                <li>توليد صور</li>
                <li>لوحة تحكم</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-4">المنصات</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>مدونة</li>
                <li>فيسبوك</li>
                <li>إنستجرام</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-4">التواصل</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>البريد الإلكتروني</li>
                <li>وسائل التواصل</li>
                <li>الدعم</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 pt-8 text-center text-slate-600">
            <p>© 2026 Content AI Transformer. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
