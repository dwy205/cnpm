import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, Video, MapPin, Edit, X, Plus } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Appointment {
  id: number;
  tutorName: string;
  subject: string;
  date: string;
  time: string;
  type: "online" | "offline";
  status: "upcoming" | "completed" | "cancelled";
}

const mockAppointments: Appointment[] = [
  {
    id: 1,
    tutorName: "Nguyễn Văn A",
    subject: "Cấu trúc dữ liệu",
    date: "2025-12-01",
    time: "14:00",
    type: "online",
    status: "upcoming",
  },
  {
    id: 2,
    tutorName: "Trần Thị B",
    subject: "Lập trình Web",
    date: "2025-12-03",
    time: "10:00",
    type: "offline",
    status: "upcoming",
  },
];

const Dashboard = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const { toast } = useToast();

  const handleCancelAppointment = (id: number) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: "cancelled" as const } : apt
    ));
    toast({
      title: "Đã hủy lịch hẹn",
      description: "Lịch hẹn của bạn đã được hủy thành công.",
    });
  };

  const handleEditAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setIsEditOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingAppointment) {
      setAppointments(appointments.map(apt =>
        apt.id === editingAppointment.id ? editingAppointment : apt
      ));
      setIsEditOpen(false);
      toast({
        title: "Đã cập nhật lịch hẹn",
        description: "Lịch hẹn của bạn đã được cập nhật thành công.",
      });
    }
  };

  const handleBookAppointment = () => {
    setIsBookingOpen(false);
    toast({
      title: "Đã đặt lịch hẹn",
      description: "Lịch hẹn mới đã được tạo thành công.",
    });
  };

  const upcomingAppointments = appointments.filter(apt => apt.status === "upcoming");
  const completedAppointments = appointments.filter(apt => apt.status === "completed");

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-foreground">Bảng điều khiển</h1>
            <p className="text-muted-foreground">
              Quản lý các buổi tư vấn và lịch hẹn của bạn
            </p>
          </div>

          <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Đặt lịch mới
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Đặt lịch tư vấn</DialogTitle>
                <DialogDescription>
                  Điền thông tin để đặt lịch tư vấn với tutor
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="tutor">Chọn Tutor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn tutor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tutor1">Nguyễn Văn A</SelectItem>
                      <SelectItem value="tutor2">Trần Thị B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="date">Ngày</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Giờ</Label>
                  <Input id="time" type="time" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="type">Hình thức</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn hình thức" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online">Trực tuyến</SelectItem>
                      <SelectItem value="offline">Trực tiếp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="notes">Ghi chú</Label>
                  <Textarea id="notes" placeholder="Nội dung cần tư vấn..." />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsBookingOpen(false)}>
                  Hủy
                </Button>
                <Button onClick={handleBookAppointment}>Xác nhận đặt lịch</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Upcoming Appointments */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">Lịch hẹn sắp tới</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {upcomingAppointments.map((appointment) => (
              <Card key={appointment.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-card-foreground">
                      {appointment.subject}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Tutor: {appointment.tutorName}
                    </p>
                  </div>
                  <Badge className="bg-primary text-primary-foreground">
                    {appointment.type === "online" ? "Trực tuyến" : "Trực tiếp"}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(appointment.date).toLocaleDateString("vi-VN")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{appointment.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    {appointment.type === "online" ? (
                      <Video className="h-4 w-4" />
                    ) : (
                      <MapPin className="h-4 w-4" />
                    )}
                    <span>
                      {appointment.type === "online"
                        ? "Google Meet"
                        : "H1-101, Khoa KHMT"}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleEditAppointment(appointment)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Đổi lịch
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleCancelAppointment(appointment.id)}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Hủy lịch
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {upcomingAppointments.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Bạn chưa có lịch hẹn nào sắp tới</p>
            </Card>
          )}
        </div>

        {/* Completed Appointments */}
        {completedAppointments.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-foreground">Lịch sử</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {completedAppointments.map((appointment) => (
                <Card key={appointment.id} className="p-6 opacity-75">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-1 text-card-foreground">
                        {appointment.subject}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Tutor: {appointment.tutorName}
                      </p>
                    </div>
                    <Badge variant="secondary">Đã hoàn thành</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(appointment.date).toLocaleDateString("vi-VN")} - {appointment.time}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Edit Dialog */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Đổi lịch hẹn</DialogTitle>
              <DialogDescription>
                Cập nhật thông tin lịch hẹn của bạn
              </DialogDescription>
            </DialogHeader>
            {editingAppointment && (
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-date">Ngày mới</Label>
                  <Input
                    id="edit-date"
                    type="date"
                    value={editingAppointment.date}
                    onChange={(e) =>
                      setEditingAppointment({
                        ...editingAppointment,
                        date: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-time">Giờ mới</Label>
                  <Input
                    id="edit-time"
                    type="time"
                    value={editingAppointment.time}
                    onChange={(e) =>
                      setEditingAppointment({
                        ...editingAppointment,
                        time: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditOpen(false)}>
                Hủy
              </Button>
              <Button onClick={handleSaveEdit}>Lưu thay đổi</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
};

export default Dashboard;
