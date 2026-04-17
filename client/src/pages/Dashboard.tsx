import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import { Search, Download, Copy, Eye, FileText } from "lucide-react";
import { toast } from "sonner";
import { exportToPDF } from "@/lib/pdfExport";

const PLATFORM_LABELS: Record<string, { label: string; color: string; icon: string }> = {
  blog: { label: "مدونة", color: "bg-blue-100 text-blue-700", icon: "📝" },
  facebook: { label: "فيسبوك", color: "bg-blue-50 text-blue-600", icon: "👍" },
  instagram: { label: "إنستجرام", color: "bg-pink-100 text-pink-700", icon: "📸" },
  twitter: { label: "تويتر", color: "bg-cyan-100 text-cyan-700", icon: "🐦" },
  linkedin: { label: "لينكدإن", color: "bg-indigo-100 text-indigo-700", icon: "💼" },
  youtube: { label: "يوتيوب", color: "bg-red-100 text-red-700", icon: "📺" },
  reddit: { label: "ريديت", color: "bg-orange-100 text-orange-700", icon: "🔗" },
  quora: { label: "كورا", color: "bg-red-50 text-red-600", icon: "❓" },
};

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [selectedTransformation, setSelectedTransformation] = useState<any>(null);

  const { data: transformations = [], isLoading } = trpc.transformations.list.useQuery(
    { skip: 0, take: 100 },
    { enabled: isAuthenticated }
  );

  const filteredTransformations = useMemo(() => {
    return transformations.filter((t) => {
      const matchesSearch =
        t.originalContent.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.rewrittenContent?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPlatform = selectedPlatform === "all" || String(t.platformId) === selectedPlatform;
      return matchesSearch && matchesPlatform;
    });
  }, [transformations, searchTerm, selectedPlatform]);

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ النص!");
  };

  const handleDownloadImage = (imageUrl: string, platformId: string) => {
    if (!imageUrl) {
      toast.error("لا توجد صورة للتحميل");
      return;
    }
    const a = document.createElement("a");
    a.href = imageUrl;
    a.download = `${platformId}-${Date.now()}.png`;
    a.click();
    toast.success("تم تحميل الصورة!");
  };

  const handleExportPDF = async (transformation: any) => {
    try {
      toast.loading("جاري إنشاء ملف PDF...");
      await exportToPDF({
        originalContent: transformation.originalContent,
        rewrittenContent: transformation.rewrittenContent || "",
        platformId: String(transformation.platformId),
        imageUrl: transformation.imageUrl || undefined,
        createdAt: transformation.createdAt,
      });
      toast.success("تم تحميل ملف PDF بنجاح!");
    } catch (error) {
      toast.error("فشل في إنشاء ملف PDF");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <Card className="p-8 text-center">
          <p className="text-lg mb-4">يرجى تسجيل الدخول لعرض لوحة التحكم</p>
          <Button className="bg-gradient-to-r from-pink-500 to-purple-500">تسجيل الدخول</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            لوحة التحكم
          </h1>
          <p className="text-gray-600">عرض وإدارة جميع تحويلاتك السابقة</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="text-3xl font-bold">{transformations.length}</div>
            <div className="text-sm opacity-90">إجمالي التحويلات</div>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-pink-500 to-pink-600 text-white">
            <div className="text-3xl font-bold">{transformations.filter(t => t.imageUrl).length}</div>
            <div className="text-sm opacity-90">مع صور</div>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="text-3xl font-bold">{transformations.filter(t => t.status === "completed").length}</div>
            <div className="text-sm opacity-90">مكتملة</div>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-cyan-500 to-cyan-600 text-white">
            <div className="text-3xl font-bold">{transformations.filter(t => t.status === "failed").length}</div>
            <div className="text-sm opacity-90">فاشلة</div>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-3 text-gray-400" size={20} />
              <Input
                placeholder="ابحث عن محتوى..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="اختر منصة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع المنصات</SelectItem>
                <SelectItem value="blog">مدونة</SelectItem>
                <SelectItem value="facebook">فيسبوك</SelectItem>
                <SelectItem value="instagram">إنستجرام</SelectItem>
                <SelectItem value="twitter">تويتر</SelectItem>
                <SelectItem value="linkedin">لينكدإن</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
            <p className="mt-4 text-gray-600">جاري التحميل...</p>
          </div>
        ) : filteredTransformations.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-gray-600 text-lg">لا توجد تحويلات حتى الآن</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredTransformations.map((transformation) => {
              const platform = PLATFORM_LABELS[transformation.platformId] || { label: transformation.platformId, color: "bg-gray-100", icon: "📄" };
              return (
                <Card
                  key={transformation.id}
                  className="p-6 hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-pink-500"
                  onClick={() => setSelectedTransformation(transformation)}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${platform.color}`}>
                          {platform.icon} {platform.label}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          transformation.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : transformation.status === "failed"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {transformation.status === "completed" ? "مكتملة" : transformation.status === "failed" ? "فاشلة" : "قيد المعالجة"}
                        </span>
                      </div>
                      <p className="text-gray-700 line-clamp-2 mb-2">{transformation.originalContent}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(transformation.createdAt).toLocaleDateString("ar-EG")}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTransformation(transformation);
                        }}
                      >
                        <Eye size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyText(transformation.rewrittenContent || "");
                        }}
                      >
                        <Copy size={16} />
                      </Button>
                      {transformation.imageUrl && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadImage(transformation.imageUrl!, String(transformation.platformId));
                          }}
                        >
                          <Download size={16} />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExportPDF(transformation);
                        }}
                      >
                        <FileText size={16} />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Detail Modal */}
        {selectedTransformation && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedTransformation(null)}
          >
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">تفاصيل التحويل</h2>
                  <button
                    onClick={() => setSelectedTransformation(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg mb-2">المحتوى الأصلي</h3>
                    <p className="bg-gray-50 p-4 rounded text-gray-700 line-clamp-3">
                      {selectedTransformation.originalContent}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg mb-2">المحتوى المعاد صياغته</h3>
                    <p className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded text-gray-700">
                      {selectedTransformation.rewrittenContent}
                    </p>
                  </div>

                  {selectedTransformation.imageUrl && (
                    <div>
                      <h3 className="font-bold text-lg mb-2">الصورة المولدة</h3>
                      <img
                        src={selectedTransformation.imageUrl}
                        alt="Generated"
                        className="w-full rounded-lg mb-2"
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-2 mt-4">
                    <Button
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500"
                      onClick={() => handleExportPDF(selectedTransformation)}
                    >
                      <FileText size={16} className="mr-2" />
                      تصدير PDF
                    </Button>
                    <Button
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      onClick={() => handleCopyText(selectedTransformation.rewrittenContent || "")}
                    >
                      <Copy size={16} className="mr-2" />
                      نسخ النص
                    </Button>
                    {selectedTransformation.imageUrl && (
                      <Button
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-500"
                        onClick={() =>
                          handleDownloadImage(selectedTransformation.imageUrl, String(selectedTransformation.platformId))
                        }
                      >
                        <Download size={16} className="mr-2" />
                        تحميل الصورة
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
