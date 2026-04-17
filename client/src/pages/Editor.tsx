import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Copy, Download, FileText, ArrowLeft, Zap, Image as ImageIcon, Save, Edit3 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { exportToPDF } from "@/lib/pdfExport";
import ImageEditor from "@/components/ImageEditor";

export default function Editor() {
  const [, setLocation] = useLocation();
  const [content, setContent] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("blog");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showSaveTemplate, setShowSaveTemplate] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [result, setResult] = useState<{
    rewrittenContent: string;
    imageUrl?: string;
  } | null>(null);
  const [showImageEditor, setShowImageEditor] = useState(false);
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);

  const { data: templates = [] } = trpc.templates.list.useQuery({
    platformId: selectedPlatform === "blog" ? 1 : selectedPlatform === "facebook" ? 2 : selectedPlatform === "instagram" ? 3 : selectedPlatform === "twitter" ? 4 : selectedPlatform === "linkedin" ? 5 : selectedPlatform === "youtube" ? 6 : selectedPlatform === "reddit" ? 7 : 8,
  });

  const transformMutation = trpc.transformations.create.useMutation({
    onSuccess: (data) => {
      setResult(data);
      setEditedImageUrl(null);
      toast.success("تم تحويل المحتوى بنجاح!");
      if (selectedTemplate) {
        const templateId = parseInt(selectedTemplate);
        if (templateId) {
          // Usage tracking will happen in the background
        }
      }
    },
    onError: (error) => {
      toast.error("حدث خطأ: " + error.message);
    },
  });

  const createTemplateMutation = trpc.templates.create.useMutation({
    onSuccess: () => {
      toast.success("تم حفظ القالب بنجاح!");
      setShowSaveTemplate(false);
      setTemplateName("");
    },
    onError: () => {
      toast.error("فشل في حفظ القالب");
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

  const handleApplyTemplate = (template: any) => {
    setSelectedTemplate(String(template.id));
    toast.success(`تم تطبيق القالب: ${template.name}`);
  };

  const handleSaveAsTemplate = () => {
    if (!templateName.trim()) {
      toast.error("يرجى إدخال اسم القالب");
      return;
    }

    const platformMap: Record<string, number> = {
      blog: 1,
      facebook: 2,
      instagram: 3,
      twitter: 4,
      linkedin: 5,
      youtube: 6,
      reddit: 7,
      quora: 8,
    };

    createTemplateMutation.mutate({
      name: templateName,
      description: `قالب لـ ${selectedPlatform}`,
      platformId: platformMap[selectedPlatform],
      style: "custom",
      tone: "professional",
      instructions: content,
    });
  };

  const handleCopyText = () => {
    if (result?.rewrittenContent) {
      navigator.clipboard.writeText(result.rewrittenContent);
      toast.success("تم نسخ النص!");
    }
  };

  const handleDownloadImage = () => {
    const imageToDownload = editedImageUrl || result?.imageUrl;
    if (imageToDownload) {
      const link = document.createElement("a");
      link.href = imageToDownload;
      link.download = `content-${selectedPlatform}-${Date.now()}.png`;
      link.click();
      toast.success("تم تحميل الصورة!");
    }
  };

  const handleEditImage = () => {
    if (result?.imageUrl) {
      setShowImageEditor(true);
    }
  };

  const handleSaveEditedImage = (editedUrl: string) => {
    setEditedImageUrl(editedUrl);
    setShowImageEditor(false);
    toast.success("تم حفظ الصورة المعدلة!");
  };

  const handleExportPDF = async () => {
    if (!result) return;
    try {
      toast.loading("جاري إنشاء ملف PDF...");
      await exportToPDF({
        originalContent: content,
        rewrittenContent: result.rewrittenContent,
        platformId: selectedPlatform,
        imageUrl: editedImageUrl || result.imageUrl,
        createdAt: new Date(),
      });
      toast.success("تم تحميل ملف PDF بنجاح!");
    } catch (error) {
      toast.error("فشل في إنشاء ملف PDF");
    }
  };

  const platformLabels: Record<string, { name: string; emoji: string; color: string }> = {
    blog: { name: "مدونة", emoji: "📝", color: "from-blue-500 to-blue-600" },
    facebook: { name: "فيسبوك", emoji: "👍", color: "from-blue-600 to-blue-700" },
    instagram: { name: "إنستجرام", emoji: "📸", color: "from-pink-500 to-purple-600" },
    twitter: { name: "تويتر", emoji: "🐦", color: "from-sky-400 to-sky-500" },
    linkedin: { name: "لينكدإن", emoji: "💼", color: "from-blue-700 to-blue-800" },
    youtube: { name: "يوتيوب", emoji: "📺", color: "from-red-500 to-red-600" },
    reddit: { name: "ريديت", emoji: "🔗", color: "from-orange-500 to-orange-600" },
    quora: { name: "كورا", emoji: "❓", color: "from-red-600 to-red-700" },
  };

  const platforms = Object.entries(platformLabels).map(([key, value]) => ({
    id: key,
    ...value,
  }));

  // Image Editor Modal
  if (showImageEditor && (editedImageUrl || result?.imageUrl)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4" dir="rtl">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-white">محرر الصور</h1>
            <Button
              onClick={() => setShowImageEditor(false)}
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              إغلاق
            </Button>
          </div>
          <ImageEditor
            imageUrl={editedImageUrl || result?.imageUrl || ""}
            onSave={handleSaveEditedImage}
            onClose={() => setShowImageEditor(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100" dir="rtl">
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
          <div className="flex gap-2">
            <Button
              onClick={() => setLocation("/calendar")}
              variant="outline"
              className="gap-2"
            >
              📅 جدول النشر
            </Button>
            <Button
              onClick={() => setLocation("/templates")}
              variant="outline"
              className="gap-2"
            >
              <Save size={18} />
              إدارة القوالب
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Platform Selector */}
            <Card className="p-6 border-0 shadow-lg">
              <h2 className="text-lg font-bold mb-4">اختر المنصة</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {platforms.map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => {
                      setSelectedPlatform(platform.id);
                      setSelectedTemplate(null);
                    }}
                    className={`p-3 rounded-lg transition-all text-center font-medium ${
                      selectedPlatform === platform.id
                        ? `bg-gradient-to-br ${platform.color} text-white shadow-lg scale-105`
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    <div className="text-2xl mb-1">{platform.emoji}</div>
                    <div className="text-sm">{platform.name}</div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Templates Selector */}
            {templates.length > 0 && (
              <Card className="p-6 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
                <h2 className="text-lg font-bold mb-4">القوالب المحفوظة</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => handleApplyTemplate(template)}
                      className={`p-3 rounded-lg transition-all text-right ${
                        selectedTemplate === String(template.id)
                          ? "bg-purple-500 text-white shadow-lg"
                          : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200"
                      }`}
                    >
                      <div className="font-medium">{template.name}</div>
                      <div className="text-xs opacity-75">{template.style} • {template.tone}</div>
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Content Input */}
            <Card className="p-6 border-0 shadow-lg">
              <h2 className="text-lg font-bold mb-4">المحتوى الأصلي</h2>
              <Textarea
                placeholder="الصق المقال أو البوست هنا..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-64 p-4 border-2 border-slate-200 rounded-lg focus:border-pink-500 focus:outline-none resize-none"
              />
              <div className="mt-4 text-sm text-slate-500">
                {content.length} حرف
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleTransform}
                disabled={transformMutation.isPending || !content.trim()}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-6 text-lg hover:shadow-lg"
              >
                {transformMutation.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    جاري المعالجة...
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5 mr-2" />
                    إعادة الصياغة
                  </>
                )}
              </Button>
              <Button
                onClick={() => setShowSaveTemplate(!showSaveTemplate)}
                variant="outline"
                className="px-6"
              >
                <Save size={18} />
              </Button>
            </div>

            {/* Save Template Form */}
            {showSaveTemplate && (
              <Card className="p-4 border-2 border-pink-200 bg-pink-50">
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="اسم القالب..."
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    className="w-full p-2 border rounded-lg"
                  />
                  <Button
                    onClick={handleSaveAsTemplate}
                    disabled={createTemplateMutation.isPending}
                    className="w-full bg-pink-500 hover:bg-pink-600"
                  >
                    حفظ كقالب
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Results Section */}
          <div className="lg:col-span-1">
            {result ? (
              <Card className="p-6 border-0 shadow-lg sticky top-24 space-y-4">
                <h2 className="text-lg font-bold">النتيجة</h2>

                {/* Rewritten Content */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm text-slate-600">المحتوى المعاد صياغته</h3>
                  <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-4 rounded-lg max-h-48 overflow-y-auto text-sm">
                    {result.rewrittenContent}
                  </div>
                  <Button
                    onClick={handleCopyText}
                    variant="outline"
                    className="w-full gap-2"
                  >
                    <Copy size={16} />
                    نسخ النص
                  </Button>
                </div>

                {/* Generated Image */}
                {(editedImageUrl || result.imageUrl) && (
                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm text-slate-600">الصورة المولدة</h3>
                    <img
                      src={editedImageUrl || result.imageUrl}
                      alt="Generated"
                      className="w-full rounded-lg"
                    />
                    <Button
                      onClick={handleEditImage}
                      variant="outline"
                      className="w-full gap-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      تحرير الصورة
                    </Button>
                    <Button
                      onClick={handleDownloadImage}
                      variant="outline"
                      className="w-full gap-2"
                    >
                      <Download size={16} />
                      تحميل الصورة
                    </Button>
                  </div>
                )}

                {/* Export Options */}
                <Button
                  onClick={handleExportPDF}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 gap-2"
                >
                  <FileText size={16} />
                  تصدير PDF
                </Button>
              </Card>
            ) : (
              <Card className="p-6 border-0 shadow-lg text-center text-slate-500">
                <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>ستظهر النتائج هنا</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
