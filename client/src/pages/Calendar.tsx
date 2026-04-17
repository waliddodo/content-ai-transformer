import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { ArrowLeft, Calendar, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function CalendarPage() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [selectedTime, setSelectedTime] = useState<string>("09:00");
  const [notes, setNotes] = useState<string>("");

  const { data: scheduledItems = [], isLoading, refetch } = trpc.calendar.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const scheduleMutation = trpc.calendar.schedule.useMutation({
    onSuccess: () => {
      toast.success("تم جدولة المحتوى بنجاح!");
      setSelectedDate(new Date().toISOString().split("T")[0]);
      setSelectedTime("09:00");
      setNotes("");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "فشل في جدولة المحتوى");
    },
  });

  const deleteMutation = trpc.calendar.delete.useMutation({
    onSuccess: () => {
      toast.success("تم حذف المحتوى المجدول!");
      refetch();
    },
    onError: () => {
      toast.error("فشل في حذف المحتوى");
    },
  });

  const handleSchedule = () => {
    if (!selectedDate || !selectedTime) {
      toast.error("يرجى اختيار التاريخ والوقت");
      return;
    }

    const dateTime = new Date(`${selectedDate}T${selectedTime}`);
    if (dateTime < new Date()) {
      toast.error("يرجى اختيار تاريخ ووقت في المستقبل");
      return;
    }

    // TODO: Get transformationId and platformId from Editor context
    scheduleMutation.mutate({
      transformationId: 1,
      platformId: 1,
      scheduledFor: dateTime,
      notes: notes || undefined,
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المحتوى المجدول؟")) {
      deleteMutation.mutate({ id });
    }
  };

  const platformLabels: Record<number, string> = {
    1: "مدونة",
    2: "فيسبوك",
    3: "إنستجرام",
    4: "تويتر",
    5: "لينكدإن",
    6: "يوتيوب",
    7: "ريديت",
    8: "كورا",
  };

  const statusLabels: Record<string, string> = {
    scheduled: "مجدول",
    published: "منشور",
    failed: "فشل",
  };

  if (!user) {
    return null;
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
                جدول النشر
              </h1>
              <p className="text-sm text-slate-500">جدول محتواك للنشر في المستقبل</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-0 shadow-lg sticky top-24">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                جدولة جديدة
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">التاريخ</label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">الوقت</label>
                  <Input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ملاحظات (اختياري)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="أضف ملاحظات حول هذا المحتوى..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleSchedule}
                  disabled={scheduleMutation.isPending}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                >
                  {scheduleMutation.isPending ? "جاري الجدولة..." : "جدول الآن"}
                </Button>
              </div>
            </Card>
          </div>

          {/* Scheduled Items List */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-0 shadow-lg">
              <h2 className="text-lg font-bold mb-4">المحتوى المجدول ({scheduledItems.length})</h2>

              {isLoading ? (
                <div className="text-center py-8 text-slate-500">جاري التحميل...</div>
              ) : scheduledItems.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  لا توجد عناصر مجدولة حالياً. ابدأ بجدولة محتواك!
                </div>
              ) : (
                <div className="space-y-3">
                  {scheduledItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 border border-slate-200 rounded-lg hover:border-pink-300 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                              {platformLabels[item.platformId] || "منصة"}
                            </span>
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded">
                              {statusLabels[item.status] || item.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600">
                            📅 {new Date(item.scheduledFor).toLocaleString("ar-EG")}
                          </p>
                          {item.notes && (
                            <p className="text-sm text-slate-500 mt-2">{item.notes}</p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(item.id)}
                            disabled={deleteMutation.isPending}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
