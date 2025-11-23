import { Link, useLocation } from "react-router-dom";
import { Home, Calendar, Users, User, Bell, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-foreground text-primary rounded flex items-center justify-center font-bold">
              BK
            </div>
            <span className="text-xl font-bold">HCMUT TUTOR</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`hover:text-primary-foreground/80 transition-colors ${
                isActive("/") ? "font-semibold" : ""
              }`}
            >
              Trang chủ
            </Link>
            <Link
              to="/dashboard"
              className={`hover:text-primary-foreground/80 transition-colors ${
                isActive("/dashboard") ? "font-semibold" : ""
              }`}
            >
              Bảng điều khiển
            </Link>
            <Link
              to="/tutors"
              className={`hover:text-primary-foreground/80 transition-colors ${
                isActive("/tutors") ? "font-semibold" : ""
              }`}
            >
              Chọn Tutor
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-primary-foreground/80 hover:bg-primary-hover">
              <Bell className="h-5 w-5" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full text-primary-foreground hover:text-primary-foreground/80 hover:bg-primary-hover">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-popover">
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex items-center gap-2 cursor-pointer">
                    <User className="h-4 w-4" />
                    Hồ sơ
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/schedule" className="flex items-center gap-2 cursor-pointer">
                    <Calendar className="h-4 w-4" />
                    Lịch trình
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer text-destructive">
                  <LogOut className="h-4 w-4" />
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-muted border-t border-border py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 HCMUT Tutor. All rights reserved.</p>
          <p className="mt-1">
            Learning Project - Software Engineering | HCM University of Technology - VNU-HCM
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
