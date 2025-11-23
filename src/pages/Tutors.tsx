import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Star, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Tutor {
  id: number;
  name: string;
  subject: string;
  rating: number;
  experience: string;
  location: string;
  available: boolean;
}

const mockTutors: Tutor[] = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    subject: "Cấu trúc dữ liệu & Giải thuật",
    rating: 4.8,
    experience: "5 năm",
    location: "Khoa KHMT",
    available: true,
  },
  {
    id: 2,
    name: "Trần Thị B",
    subject: "Lập trình Web",
    rating: 4.9,
    experience: "3 năm",
    location: "Khoa KHMT",
    available: true,
  },
  {
    id: 3,
    name: "Lê Văn C",
    subject: "Trí tuệ nhân tạo",
    rating: 4.7,
    experience: "4 năm",
    location: "Khoa KHMT",
    available: false,
  },
  {
    id: 4,
    name: "Phạm Thị D",
    subject: "Cơ sở dữ liệu",
    rating: 4.9,
    experience: "6 năm",
    location: "Khoa KHMT",
    available: true,
  },
];

const Tutors = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTutor, setSelectedTutor] = useState<number | null>(null);
  const { toast } = useToast();

  const filteredTutors = mockTutors.filter((tutor) =>
    tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tutor.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectTutor = (tutorId: number) => {
    setSelectedTutor(tutorId);
    const tutor = mockTutors.find((t) => t.id === tutorId);
    toast({
      title: "Đã chọn tutor",
      description: `Bạn đã chọn ${tutor?.name}. Vui lòng đặt lịch để bắt đầu học.`,
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-foreground">Chọn Tutor</h1>
          <p className="text-muted-foreground">
            Tìm và chọn tutor phù hợp với nhu cầu học tập của bạn
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc môn học..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Tutors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <Card
              key={tutor.id}
              className={`p-6 hover:shadow-lg transition-all ${
                selectedTutor === tutor.id ? "ring-2 ring-primary" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1 text-card-foreground">
                    {tutor.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{tutor.subject}</p>
                </div>
                {tutor.available ? (
                  <Badge className="bg-success text-success-foreground">Có sẵn</Badge>
                ) : (
                  <Badge variant="secondary">Bận</Badge>
                )}
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-warning fill-warning" />
                  <span className="text-card-foreground">{tutor.rating}/5.0</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{tutor.location}</span>
                </div>
                <p className="text-muted-foreground">Kinh nghiệm: {tutor.experience}</p>
              </div>

              <Button
                className="w-full"
                onClick={() => handleSelectTutor(tutor.id)}
                disabled={!tutor.available || selectedTutor === tutor.id}
              >
                {selectedTutor === tutor.id ? "Đã chọn" : "Chọn tutor"}
              </Button>
            </Card>
          ))}
        </div>

        {filteredTutors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Không tìm thấy tutor phù hợp</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Tutors;
