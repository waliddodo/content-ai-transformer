import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Plus, Trash2, Heart, Edit2, Copy } from "lucide-react";
import { toast } from "sonner";

const PLATFORM_LABELS: Record<string, { label: string; color: string; icon: string }> = {
  "1": { label: "مدونة", color: "bg-blue-100 text-blue-700", icon: "📝" },
  "2": { label: "فيسبوك", color: "bg-blue-50 text-blue-600", icon: "👍" },
  "3": { label: "إنستجرام", color: "bg-pink-100 text-pink-700", icon: "📸" },
  "4": { label: "تويتر", color: "bg-cyan-100 text-cyan-700", icon: "🐦" },
  "5": { label: "لينكدإن", color: "bg-indigo-100 text-indigo-700", icon: "💼" },
};

const STYLE_OPTIONS = [
  { value: "formal", label: "رسمي" },
  { value: "engaging", label: "جذاب" },
  { value: "concise", label: "موجز" },
  { value: "creative", label: "إبداعي" },
  { value: "professional", label: "احترافي" },
];

const TONE_OPTIONS = [
  { value: "professional", label: "احترافي" },
  { value: "casual", label: "عادي" },
  { value: "humorous", label: "فكاهي" },
  { value: "inspirational", label: "ملهم" },
  { value: "technical", label: "تقني" },
];

export default function Templates() {
  const { user, isAuthenticated } = useAuth();
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    platformId: "1",
    style: "formal",
    tone: "professional",
    instructions: "",
  });

  const { data: templates = [], isLoading, refetch } = trpc.templates.list.useQuery(
    {
      platformId: selectedPlatform === "all" ? undefined : parseInt(selectedPlatform),
      isFavoriteOnly: false,
    },
    { enabled: isAuthenticated }
  );

  const createMutation = trpc.templates.create.useMutation({
    onSuccess: () => {
      toast.success("تم إنشاء القالب بنجاح!");
      setFormData({ name: "", description: "", platformId: "1", style: "formal", tone: "professional", instructions: "" });
      setShowCreateForm(false);
      refetch();
    },
    onError: () => {
      toast.error("فشل في إنشاء القالب");
    },
  });

  const updateMutation = trpc.templates.update.useMutation({
    onSuccess: () => {
      toast.success("تم تحديث القالب بنجاح!");
      setEditingTemplate(null);
      setFormData({ name: "", description: "", platformId: "1", style: "formal", tone: "professional", instructions: "" });
      refetch();
    },
    onError: () => {
      toast.error("فشل في تحديث القالب");
    },
  });

  const deleteMutation = trpc.templates.delete.useMutation({
    onSuccess: () => {
      toast.success("تم حذف القالب بنجاح!");
      refetch();
    },
    onError: () => {
      toast.error("فشل في حذف القالب");
    },
  });

  const toggleFavoriteMutation = trpc.templates.toggleFavorite.useMutation({
    onSuccess: () => {
      refetch();
    },
    onError: () => {
      toast.error("فشل في تحديث المفضلة");
    },
  });

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error("يرجى إدخال اسم القالب");
      return;
    }

    if (editingTemplate) {
      updateMutation.mutate({
        id: editingTemplate.id,
        name: formData.name,
        description: formData.description,
        style: formData.style,
        tone: formData.tone,
        instructions: formData.instructions,
      });
    } else {
      createMutation.mutate({
        name: formData.name,
        description: formData.description,
        platformId: parseInt(formData.platformId),
        style: formData.style,
        tone: formData.tone,
        instructions: formData.instructions,
      });
    }
  };

  const handleEdit = (template: any) => {
    setEditingTemplate(template);
    setFormData({
      name: template.name,
      description: template.description || "",
      platformId: String(template.platformId),
      style: template.style,
      tone: template.tone || "professional",
      instructions: template.instructions || "",
    });
    setShowCreateForm(true);
  };

  const handleCopyTemplate = (template: any) => {
    const templateText = `القالب: ${template.name}\nالأسلوب: ${template.style}\nالنبرة: ${template.tone}\nالتعليمات: ${template.instructions}`;
    navigator.clipboard.writeText(templateText);
    toast.success("تم نسخ القالب!");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <Card className="p-8 text-center">
          <p className="text-lg mb-4">يرجى تسجيل الدخول لعرض القوالب</p>
          <Button className="bg-gradient-to-r from-pink-500 to-purple-500">تسجيل الدخول</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
              القوالب المحفوظة
            </h1>
            <p className="text-gray-600">أنشئ وأدر قوالب الكتابة المفضلة لديك</p>
          </div>
          <Button
            onClick={() => {
              setEditingTemplate(null);
              setFormData({ name: "", description: "", platformId: "1", style: "formal", tone: "professional", instructions: "" });
              setShowCreateForm(!showCreateForm);
            }}
            className="bg-gradient-to-r from-pink-500 to-purple-500"
          >
            <Plus size={20} className="mr-2" />
            قالب جديد
          </Button>
        </div>

        {/* Create/Edit Form */}
        {showCreateForm && (
          <Card className="p-6 mb-8 border-2 border-pink-200">
            <h2 className="text-2xl font-bold mb-4">
              {editingTemplate ? "تعديل القالب" : "إنشاء قالب جديد"}
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">اسم القالب</label>
                  <Input
                    placeholder="مثال: قالب المدونة الرسمي"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">المنصة</label>
                  <Select value={formData.platformId} onValueChange={(value) => setFormData({ ...formData, platformId: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">📝 مدونة</SelectItem>
                      <SelectItem value="2">👍 فيسبوك</SelectItem>
                      <SelectItem value="3">📸 إنستجرام</SelectItem>
                      <SelectItem value="4">🐦 تويتر</SelectItem>
                      <SelectItem value="5">💼 لينكدإن</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">الوصف</label>
                <Input
                  placeholder="وصف القالب..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">الأسلوب</label>
                  <Select value={formData.style} onValueChange={(value) => setFormData({ ...formData, style: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STYLE_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">النبرة</label>
                  <Select value={formData.tone} onValueChange={(value) => setFormData({ ...formData, tone: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TONE_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">التعليمات المخصصة</label>
                <textarea
                  placeholder="أضف تعليمات مخصصة لإعادة الصياغة..."
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  rows={4}
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {editingTemplate ? "تحديث القالب" : "إنشاء القالب"}
                </Button>
                <Button
                  onClick={() => {
                    setShowCreateForm(false);
                    setEditingTemplate(null);
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  إلغاء
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Filter */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-8">
          <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="اختر منصة" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع المنصات</SelectItem>
              <SelectItem value="1">📝 مدونة</SelectItem>
              <SelectItem value="2">👍 فيسبوك</SelectItem>
              <SelectItem value="3">📸 إنستجرام</SelectItem>
              <SelectItem value="4">🐦 تويتر</SelectItem>
              <SelectItem value="5">💼 لينكدإن</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Templates Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
            <p className="mt-4 text-gray-600">جاري التحميل...</p>
          </div>
        ) : templates.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-gray-600 text-lg">لا توجد قوالب حتى الآن</p>
            <p className="text-gray-500 mt-2">ابدأ بإنشاء قالب جديد لحفظ أساليب الكتابة المفضلة</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => {
              const platform = PLATFORM_LABELS[String(template.platformId)] || { label: "غير معروف", color: "bg-gray-100", icon: "📄" };
              return (
                <Card key={template.id} className="p-4 hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{template.name}</h3>
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${platform.color}`}>
                        {platform.icon} {platform.label}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleFavoriteMutation.mutate({ id: template.id })}
                      className={`p-2 rounded-full transition-colors ${
                        template.isFavorite === 1
                          ? "bg-red-100 text-red-500"
                          : "bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-500"
                      }`}
                    >
                      <Heart size={18} />
                    </button>
                  </div>

                  {template.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{template.description}</p>
                  )}

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">الأسلوب:</span>
                      <span className="font-medium">{template.style}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">النبرة:</span>
                      <span className="font-medium">{template.tone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">الاستخدامات:</span>
                      <span className="font-medium">{template.usageCount || 0}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(template)}
                      className="flex-1"
                    >
                      <Edit2 size={16} className="mr-1" />
                      تعديل
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopyTemplate(template)}
                    >
                      <Copy size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteMutation.mutate({ id: template.id })}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
