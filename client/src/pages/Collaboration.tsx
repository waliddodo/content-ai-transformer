import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/_core/hooks/useAuth";
import { Users, Share2, MessageSquare, Bell, Plus, Send } from "lucide-react";

export default function Collaboration() {
  const { user } = useAuth();
  const [teamName, setTeamName] = useState("");
  const [teamDescription, setTeamDescription] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [memberRole, setMemberRole] = useState("viewer");
  const [shareContentType, setShareContentType] = useState<"template" | "transformation" | "project">("template");
  const [shareContentId, setShareContentId] = useState("");
  const [sharePermission, setSharePermission] = useState("view");
  const [commentText, setCommentText] = useState("");

  // Queries
  const { data: myTeams = [] } = trpc.collaboration.getMyTeams.useQuery();
  const { data: teamMembers = [] } = trpc.collaboration.getTeamMembers.useQuery(
    { teamId: selectedTeam || 0 },
    { enabled: !!selectedTeam }
  );
  const { data: sharedContent = [] } = trpc.collaboration.getSharedWithMe.useQuery();
  const { data: notifications = [] } = trpc.collaboration.getNotifications.useQuery();

  // Mutations
  const createTeamMutation = trpc.collaboration.createTeam.useMutation();
  const addMemberMutation = trpc.collaboration.addTeamMember.useMutation();
  const shareContentMutation = trpc.collaboration.shareContent.useMutation();
  const addCommentMutation = trpc.collaboration.addComment.useMutation();

  const handleCreateTeam = async () => {
    if (!teamName.trim()) return;
    try {
      await createTeamMutation.mutateAsync({
        name: teamName,
        description: teamDescription,
      });
      setTeamName("");
      setTeamDescription("");
    } catch (error) {
      console.error("Failed to create team:", error);
    }
  };

  const handleAddMember = async () => {
    if (!selectedTeam || !newMemberEmail.trim()) return;
    try {
      // In a real app, you'd look up the user by email
      // For now, we'll just show a placeholder
      alert("في تطبيق حقيقي، سيتم البحث عن المستخدم بالبريد الإلكتروني");
    } catch (error) {
      console.error("Failed to add member:", error);
    }
  };

  const handleShareContent = async () => {
    if (!shareContentId.trim()) return;
    try {
      // In a real app, you'd select a user to share with
      alert("في تطبيق حقيقي، ستختار مستخدماً لمشاركة المحتوى معه");
    } catch (error) {
      console.error("Failed to share content:", error);
    }
  };

  const handleAddComment = async (contentType: string, contentId: number) => {
    if (!commentText.trim()) return;
    try {
      await addCommentMutation.mutateAsync({
        contentType: contentType as any,
        contentId,
        text: commentText,
      });
      setCommentText("");
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            التعاون والمشاركة
          </h1>
          <p className="text-gray-600">إدارة فريقك ومشاركة المحتوى مع الآخرين</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Teams Section */}
          <Card className="lg:col-span-1 p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-pink-600" />
                فريقي
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                    <Plus className="w-4 h-4 mr-2" />
                    فريق جديد
                  </Button>
                </DialogTrigger>
                <DialogContent dir="rtl">
                  <DialogHeader>
                    <DialogTitle>إنشاء فريق جديد</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input
                      placeholder="اسم الفريق"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                    />
                    <Input
                      placeholder="الوصف (اختياري)"
                      value={teamDescription}
                      onChange={(e) => setTeamDescription(e.target.value)}
                    />
                    <Button
                      onClick={handleCreateTeam}
                      className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                    >
                      إنشاء الفريق
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-2">
              {myTeams.length === 0 ? (
                <p className="text-gray-500 text-sm">لا توجد فرق حالياً</p>
              ) : (
                myTeams.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => setSelectedTeam(team.id)}
                    className={`w-full text-right p-3 rounded-lg transition-colors ${
                      selectedTeam === team.id
                        ? "bg-gradient-to-r from-pink-100 to-purple-100 border-2 border-pink-600"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <p className="font-semibold text-sm">{team.name}</p>
                    {team.description && <p className="text-xs text-gray-600">{team.description}</p>}
                  </button>
                ))
              )}
            </div>
          </Card>

          {/* Team Members Section */}
          <Card className="lg:col-span-1 p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                أعضاء الفريق
              </h2>
              {selectedTeam && (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      إضافة
                    </Button>
                  </DialogTrigger>
                  <DialogContent dir="rtl">
                    <DialogHeader>
                      <DialogTitle>إضافة عضو جديد</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="البريد الإلكتروني"
                        value={newMemberEmail}
                        onChange={(e) => setNewMemberEmail(e.target.value)}
                      />
                      <Select value={memberRole} onValueChange={setMemberRole}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="viewer">عارض</SelectItem>
                          <SelectItem value="editor">محرر</SelectItem>
                          <SelectItem value="admin">مسؤول</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        onClick={handleAddMember}
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                      >
                        إضافة العضو
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            <div className="space-y-2">
              {teamMembers.length === 0 ? (
                <p className="text-gray-500 text-sm">لا يوجد أعضاء</p>
              ) : (
                teamMembers.map((member) => (
                  <div key={member.id} className="p-3 bg-gray-100 rounded-lg">
                    <p className="font-semibold text-sm">المستخدم #{member.userId}</p>
                    <p className="text-xs text-gray-600 capitalize">{member.role}</p>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Notifications Section */}
          <Card className="lg:col-span-1 p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-blue-600" />
              الإخطارات
            </h2>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-gray-500 text-sm">لا توجد إخطارات</p>
              ) : (
                notifications.map((notification) => (
                  <div key={notification.id} className="p-3 bg-blue-50 rounded-lg border-r-4 border-blue-600">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    {notification.message && <p className="text-xs text-gray-600">{notification.message}</p>}
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(notification.createdAt).toLocaleDateString("ar-EG")}
                    </p>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Shared Content Section */}
        <Card className="mt-6 p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Share2 className="w-5 h-5 text-green-600" />
              المحتوى المشارك معي
            </h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                  <Share2 className="w-4 h-4 mr-2" />
                  مشاركة محتوى
                </Button>
              </DialogTrigger>
              <DialogContent dir="rtl">
                <DialogHeader>
                  <DialogTitle>مشاركة محتوى</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Select value={shareContentType} onValueChange={(value) => setShareContentType(value as any)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="template">قالب</SelectItem>
                      <SelectItem value="transformation">تحويل</SelectItem>
                      <SelectItem value="project">مشروع</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="معرّف المحتوى"
                    value={shareContentId}
                    onChange={(e) => setShareContentId(e.target.value)}
                  />
                  <Select value={sharePermission} onValueChange={setSharePermission}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="view">عرض فقط</SelectItem>
                      <SelectItem value="edit">تعديل</SelectItem>
                      <SelectItem value="admin">إدارة</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={handleShareContent}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    مشاركة
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sharedContent.length === 0 ? (
              <p className="text-gray-500 text-sm col-span-full">لا يوجد محتوى مشارك</p>
            ) : (
              sharedContent.map((item) => (
                <Card key={item.id} className="p-4 border-l-4 border-green-600 bg-green-50">
                  <p className="font-semibold text-sm mb-2 capitalize">{item.contentType}</p>
                  <p className="text-xs text-gray-600 mb-3">المعرّف: {item.contentId}</p>
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="أضف تعليق..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      onClick={() => handleAddComment(item.contentType, item.contentId)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
