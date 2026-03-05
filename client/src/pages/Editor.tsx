import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, Copy, Download, FileText, ArrowLeft, Zap, Image as ImageIcon } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function Editor() {
  const [, setLocation] = useLocation();
  const [content, setContent] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("blog");
  const [result, setResult] = useState<{
    rewrittenContent: string;
    imageUrl?: string;
  } | null>(null);

  const transformMutation = trpc.transformations.create.useMutation({
    onSuccess: (data) => {
      setResult(data);
      toast.success("تم تحويل المحتوى بنجاح!");
    },
    onError: (error) => {
      toast.error("حدث خطأ: " + error.message);
    },
  });

  const handleTransform = async () => {
    if (!content.trim()) {
      toast.error("يرجى إدخال محتوى");
      return;
    }

    try {
      await transformMutation.mutateAsync({
        originalContent: content,
        platformId: selectedPlatform,
        generateImage: true,
      });
    } catch (error) {
      console.error("Transform error:", error);
    }
  };

  const handleCopyText = () => {
    if (result?.rewrittenContent) {
      navigator.clipboard.writeText(result.rewrittenContent);
      toast.success("تم نسخ النص!");
    }
  };

  const handleDownloadImage = () => {
    if (result?.imageUrl) {
      const link = document.createElement("a");
      link.href = result.imageUrl;
      link.download = `content-${selectedPlatform}-${Date.now()}.png`;
      link.click();
      toast.success("تم تحميل الصورة!");
    }
  };

  const platformLabels: Record<string, { name: string; emoji: string; color: string }> = {
    blog: { name: "مدونة", emoji: "📝", color: "from-blue-500 to-blue-600" },
    facebook: { name: "فيسبوك", emoji: "👍", color: "from-blue-600 to-blue-700" },
    instagram: { name: "إنستجرام", emoji: "📸", color: "from-pink-500 to-purple-600" },
    twitter: { name: "تويتر", emoji: "🐦", color: "from-sky-400 to-sky-500" },
    linkedin: { name: "لينكدإن", emoji: "💼", color: "from-blue-700 to-blue-800" },
  };

  const platforms = Object.entries(platformLabels).map(([key, value]) => ({
    id: key,
    ...value,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <div className="border-b border-slate-200/50 backdrop-blur-sm bg-white/80 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              className="hover:bg-slate-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                محرر المحتوى
              </h1>
              <p className="text-sm text-slate-500">أعد صياغة محتواك لأي منصة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-1 space-y-6">
            {/* Content Input Card */}
            <Card className="p-6 border-0 shadow-lg hover:shadow-xl transition-all bg-white">
              <h2 className="text-xl font-bold mb-4 text-slate-900">المحتوى الأصلي</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold mb-3 block text-slate-700">اختر المنصة</label>
                  <div className="grid grid-cols-2 gap-2">
                    {platforms.map((platform) => (
                      <button
                        key={platform.id}
                        onClick={() => setSelectedPlatform(platform.id)}
                        className={`p-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                          selectedPlatform === platform.id
                            ? `bg-gradient-to-r ${platform.color} text-white shadow-lg scale-105`
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        <span className="text-lg">{platform.emoji}</span>
                        <span className="text-xs">{platform.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-3 block text-slate-700">أدخل المحتوى</label>
                  <Textarea
                    placeholder="الصق المقال أو البوست هنا... يمكنك نسخ ولصق أي محتوى"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-64 resize-none border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 rounded-lg"
                  />
                  <p className="text-xs text-slate-500 mt-2 flex justify-between">
                    <span>عدد الأحرف</span>
                    <span className={content.length > 10000 ? "text-red-500 font-bold" : ""}>
                      {content.length} / 10000
                    </span>
                  </p>
                </div>

                <Button
                  onClick={handleTransform}
                  disabled={transformMutation.isPending || !content.trim()}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-0 py-6 text-lg font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  {transformMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      جاري المعالجة...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-5 w-5" />
                      تحويل المحتوى
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Tips Card */}
            <Card className="p-4 border-0 shadow-md bg-gradient-to-br from-blue-50 to-indigo-50">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-xl">💡</span>
                نصائح مفيدة
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✓ استخدم محتوى واضح ومنظم</li>
                <li>✓ تجنب الكلمات المعقدة جداً</li>
                <li>✓ اترك مسافات بين الفقرات</li>
              </ul>
            </Card>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-2">
            {result ? (
              <div className="space-y-6">
                {/* Text Preview */}
                <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-all bg-white">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">المحتوى المعاد صياغته</h2>
                    <Badge className={`bg-gradient-to-r ${platformLabels[selectedPlatform].color} text-white border-0 text-sm py-2 px-4`}>
                      {platformLabels[selectedPlatform].emoji} {platformLabels[selectedPlatform].name}
                    </Badge>
                  </div>
                  
                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 mb-6 min-h-40 max-h-96 overflow-y-auto border-2 border-slate-200">
                    <p className="text-slate-800 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                      {result.rewrittenContent}
                    </p>
                  </div>

                  <Button
                    onClick={handleCopyText}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0 py-6 font-bold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Copy className="mr-2 h-5 w-5" />
                    نسخ النص
                  </Button>
                </Card>

                {/* Image Preview */}
                {result.imageUrl && (
                  <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-all bg-white">
                    <h2 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-2">
                      <ImageIcon className="h-6 w-6 text-purple-600" />
                      الصورة المولدة
                    </h2>
                    <div className="bg-slate-100 rounded-xl overflow-hidden mb-6 border-2 border-slate-200">
                      <img
                        src={result.imageUrl}
                        alt="Generated content image"
                        className="w-full h-auto hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <Button
                      onClick={handleDownloadImage}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white border-0 py-6 font-bold shadow-lg hover:shadow-xl transition-all"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      تحميل الصورة
                    </Button>
                  </Card>
                )}

                {/* Export Options */}
                <Card className="p-8 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
                  <h2 className="text-2xl font-bold mb-6 text-slate-900">خيارات التصدير</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      variant="outline" 
                      className="py-6 border-2 border-slate-300 hover:border-pink-500 hover:bg-pink-50 font-bold"
                    >
                      <Copy className="mr-2 h-5 w-5" />
                      نسخ الكل
                    </Button>
                    <Button 
                      variant="outline"
                      className="py-6 border-2 border-slate-300 hover:border-purple-500 hover:bg-purple-50 font-bold"
                    >
                      <FileText className="mr-2 h-5 w-5" />
                      تصدير PDF
                    </Button>
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="p-16 border-0 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center min-h-96">
                <div className="text-center">
                  <div className="mb-4 text-6xl">📝</div>
                  <p className="text-xl font-semibold text-slate-900 mb-2">لم يتم تحويل أي محتوى بعد</p>
                  <p className="text-slate-600">أدخل المحتوى واختر منصة لبدء التحويل</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
