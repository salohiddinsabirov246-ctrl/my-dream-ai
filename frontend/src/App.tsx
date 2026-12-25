import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { LoginGate } from "@/components/LoginGate";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import AdminPage from "@/pages/AdminPage";
import AiTeacherPage from "@/pages/AiTeacherPage";
import EnglishPage from "@/pages/EnglishPage";
import HomeworkPage from "@/pages/HomeworkPage";
import HomePage from "@/pages/HomePage";
import NewsPage from "@/pages/NewsPage";
import ProfilePage from "@/pages/ProfilePage";
import SchedulePage from "@/pages/SchedulePage";
import VideosPage from "@/pages/VideosPage";
import ResultsPage from "@/pages/ResultsPage";

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AuthProvider>
          <LoginGate>
            <AppShell>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/ai-teacher" element={<AiTeacherPage />} />
                <Route path="/english" element={<EnglishPage />} />
                <Route path="/homework" element={<HomeworkPage />} />
                <Route path="/schedule" element={<SchedulePage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/videos" element={<VideosPage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </AppShell>
          </LoginGate>
        </AuthProvider>
      </StoreProvider>
    </BrowserRouter>
  );
}
