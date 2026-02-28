import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Zap, Image as ImageIcon, BarChart3, Share2, Download } from "lucide-react";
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
    },
    {
      icon: ImageIcon,
      title: "توليد الصور",
      description: "إنشاء صور احترافية تلقائياً باستخدام الذكاء الاصطناعي",
    },
    {
      icon: Zap,
      title: "سرعة فائقة",
      description: "معالجة فورية لمحتواك دون انتظار طويل",
    },
    {
      icon: Share2,
      title: "منصات متعددة",
      description: "دعم مدونة، فيسبوك، إنستجرام، تويتر، لينكدإن",
    },
    {
      icon: BarChart3,
      title: "لوحة تحكم",
      description: "تتبع جميع تحويلاتك وإدارة محتواك بسهولة",
    },
    {
      icon: Download,
      title: "خيارات تصدير",
      description: "احفظ محتواك بصيغ متعددة (نص، صورة، PDF)",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-accent" />
            <span className="font-bold text-lg">Content AI Transformer</span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">مرحباً، {user?.name}</span>
                <Button onClick={() => setLocation("/editor")}>الذهاب للمحرر</Button>
              </>
            ) : (
              <Button asChild>
                <a href={getLoginUrl()}>
                  تسجيل الدخول
                </a>
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <Badge className="mb-4" variant="secondary">
          🚀 الجيل الجديد من أدوات المحتوى
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
          أعد صياغة محتواك للمنصات المختلفة
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          استخدم قوة الذكاء الاصطناعي لتحويل مقالاتك وبوستاتك إلى محتوى احترافي مخصص لكل منصة
        </p>
        <Button
          size="lg"
          onClick={() => isAuthenticated ? setLocation("/editor") : window.location.href = getLoginUrl()}
          className="text-lg px-8 py-6"
        >
          ابدأ الآن مجاناً
        </Button>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">المميزات الرئيسية</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <Icon className="h-8 w-8 text-accent mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <Card className="p-12 bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">جاهز لتحويل محتواك؟</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              انضم إلى آلاف المحتوى كريتورز الذين يستخدمون Content AI Transformer لتحسين إنتاجيتهم
            </p>
            <Button
              size="lg"
              onClick={() => isAuthenticated ? setLocation("/editor") : window.location.href = getLoginUrl()}
            >
              ابدأ الآن
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p>© 2026 Content AI Transformer. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
