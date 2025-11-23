import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, Calendar, Users, TrendingUp } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-hover text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            HCMUT MENTORING
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto">
            Nền tảng học tập cá nhân hóa để phát triển kỹ năng và kiến thức chuyên sâu
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/tutors">Bắt đầu ngay</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/dashboard">Xem bảng điều khiển</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Tính năng chính
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Chọn Tutor</h3>
              <p className="text-muted-foreground">
                Tìm và chọn tutor phù hợp với nhu cầu học tập của bạn
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Đặt lịch</h3>
              <p className="text-muted-foreground">
                Dễ dàng đặt, đổi và hủy lịch tư vấn với tutor
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Buổi tư vấn</h3>
              <p className="text-muted-foreground">
                Quản lý và theo dõi các buổi tư vấn của bạn
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow bg-card">
              <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Theo dõi tiến độ</h3>
              <p className="text-muted-foreground">
                Xem báo cáo và đánh giá về quá trình học tập
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Hỗ trợ HCMUT
          </h2>
          <div className="max-w-3xl mx-auto">
            <Card className="p-6 mb-4 bg-card">
              <h3 className="font-semibold mb-2 text-card-foreground">Làm thế nào để chọn tutor?</h3>
              <p className="text-muted-foreground">
                Vào mục "Chọn Tutor" và xem danh sách các tutor có sẵn. Bạn có thể lọc theo môn học, kinh nghiệm và đánh giá.
              </p>
            </Card>
            <Card className="p-6 mb-4 bg-card">
              <h3 className="font-semibold mb-2 text-card-foreground">Tôi có thể đổi lịch hẹn không?</h3>
              <p className="text-muted-foreground">
                Có, bạn có thể đổi hoặc hủy lịch hẹn trong mục "Bảng điều khiển". Vui lòng thông báo trước ít nhất 24 giờ.
              </p>
            </Card>
            <Card className="p-6 bg-card">
              <h3 className="font-semibold mb-2 text-card-foreground">Tutor có thể mở buổi tư vấn như thế nào?</h3>
              <p className="text-muted-foreground">
                Tutor có thể mở buổi tư vấn mới thông qua trang "Bảng điều khiển", chọn thời gian và hình thức (trực tuyến hoặc trực tiếp).
              </p>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
