import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Copy, Download, FileText } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Editor() {
  const [content, setContent] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("blog");
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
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

    setIsGeneratingImage(true);
    try {
      await transformMutation.mutateAsync({
        originalContent: content,
        platformId: selectedPlatform,
        generateImage: true,
      });
    } finally {
      setIsGeneratingImage(false);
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

  const platformLabels: Record<string, string> = {
    blog: "مدونة / Blog",
    facebook: "فيسبوك / Facebook",
    instagram: "إنستجرام / Instagram",
    twitter: "تويتر / Twitter",
    linkedin: "لينكدإن / LinkedIn",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gradient">Content AI Transformer</h1>
          <p className="text-muted-foreground">أعد صياغة محتواك لأي منصة باستخدام الذكاء الاصطناعي</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <Card className="p-6 card-shadow">
              <h2 className="text-xl font-semibold mb-4">المحتوى الأصلي</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">اختر المنصة</label>
                  <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blog">مدونة / Blog</SelectItem>
                      <SelectItem value="facebook">فيسبوك / Facebook</SelectItem>
                      <SelectItem value="instagram">إنستجرام / Instagram</SelectItem>
                      <SelectItem value="twitter">تويتر / Twitter</SelectItem>
                      <SelectItem value="linkedin">لينكدإن / LinkedIn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">أدخل المحتوى</label>
                  <Textarea
                    placeholder="الصق المقال أو البوست هنا..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-64 resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    {content.length} / 10000 أحرف
                  </p>
                </div>

                <Button
                  onClick={handleTransform}
                  disabled={transformMutation.isPending || !content.trim()}
                  className="w-full"
                  size="lg"
                >
                  {transformMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      جاري المعالجة...
                    </>
                  ) : (
                    "تحويل المحتوى"
                  )}
                </Button>
              </div>
            </Card>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-2">
            {result ? (
              <div className="space-y-6">
                {/* Text Preview */}
                <Card className="p-6 card-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">المحتوى المعاد صياغته</h2>
                    <Badge variant="secondary">{platformLabels[selectedPlatform]}</Badge>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-4 mb-4 min-h-40 max-h-64 overflow-y-auto">
                    <p className="text-sm whitespace-pre-wrap">{result.rewrittenContent}</p>
                  </div>

                  <Button
                    onClick={handleCopyText}
                    variant="outline"
                    className="w-full"
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    نسخ النص
                  </Button>
                </Card>

                {/* Image Preview */}
                {result.imageUrl && (
                  <Card className="p-6 card-shadow">
                    <h2 className="text-xl font-semibold mb-4">الصورة المولدة</h2>
                    <div className="bg-muted rounded-lg overflow-hidden mb-4">
                      <img
                        src={result.imageUrl}
                        alt="Generated content image"
                        className="w-full h-auto"
                      />
                    </div>
                    <Button
                      onClick={handleDownloadImage}
                      variant="outline"
                      className="w-full"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      تحميل الصورة
                    </Button>
                  </Card>
                )}

                {/* Export Options */}
                <Card className="p-6 card-shadow">
                  <h2 className="text-xl font-semibold mb-4">خيارات التصدير</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline">
                      <Copy className="mr-2 h-4 w-4" />
                      نسخ الكل
                    </Button>
                    <Button variant="outline">
                      <FileText className="mr-2 h-4 w-4" />
                      تصدير PDF
                    </Button>
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="p-12 card-shadow flex items-center justify-center min-h-96">
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">لم يتم تحويل أي محتوى بعد</p>
                  <p className="text-sm text-muted-foreground">أدخل المحتوى واختر منصة لبدء التحويل</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
