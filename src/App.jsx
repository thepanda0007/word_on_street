import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ArticlesPage from "./pages/ArticlesPage";
import { Route, Routes } from "react-router-dom";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import BookmarksPage from "./pages/BookmarksPage";
import MarketSummary from "./pages/MarketSummary";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#141a28] flex lg:justify-center">
      <div className="flex h-screen w-full lg:max-w-6xl lg:ring-1 lg:ring-[#cfc8ef]">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 bg-[#F4E2CF] overflow-y-auto">
          <Header setSidebarOpen={setSidebarOpen} />

          <Routes>
            <Route path="/" element={<ArticlesPage />} />
            <Route path="/summary" element={<MarketSummary />} />
            <Route path="/article/:id" element={<ArticleDetailPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
