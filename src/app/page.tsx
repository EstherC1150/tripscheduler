"use client";

import { useState } from "react";
import TabBar, { type TabId } from "@/components/TabBar";
import AppHeader from "@/components/AppHeader";
import LoginPage from "@/components/LoginPage";
import TripsView from "@/components/views/TripsView";
import WishlistView from "@/components/views/WishlistView";
import ChecklistView from "@/components/views/ChecklistView";
import ShoppingView from "@/components/views/ShoppingView";
import FriendsView from "@/components/views/FriendsView";

const TAB_CONFIG: Record<TabId, { title: string; subtitle: string }> = {
  trips:     { title: "✈️ 내 여행",       subtitle: "떠날 준비 됐나요?" },
  wishlist:  { title: "⭐ 위시리스트",  subtitle: "원하는 것들을 모아봐요" },
  checklist: { title: "✅ 체크리스트", subtitle: "하나씩 해치워요!" },
  shopping:  { title: "🛒 쇼핑 위시",   subtitle: "사고 싶은 것들" },
  friends:   { title: "👥 친구",         subtitle: "같이 계획해요" },
};

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("trips");

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const { title, subtitle } = TAB_CONFIG[activeTab];

  return (
    <>
      {/* 배경 장식 */}
      <div className="bg-blob w-48 h-48 -top-12 -right-12 pointer-events-none"
        style={{ background: "oklch(0.92 0.08 60)", position: "absolute", zIndex: 0 }} />
      <div className="bg-blob w-32 h-32 bottom-24 -left-8 pointer-events-none"
        style={{ background: "oklch(0.88 0.06 220)", position: "absolute", zIndex: 0 }} />

      {/* 헤더 */}
      <AppHeader
        title={title}
        subtitle={subtitle}
        userName="여행자"
        onSettingsClick={() => {}}
      />

      {/* 컨텐츠 */}
      <main className="flex-1 overflow-hidden relative z-10">
        {activeTab === "trips"     && <TripsView />}
        {activeTab === "wishlist"  && <WishlistView />}
        {activeTab === "checklist" && <ChecklistView />}
        {activeTab === "shopping"  && <ShoppingView />}
        {activeTab === "friends"   && <FriendsView />}
      </main>

      {/* 탭바 */}
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </>
  );
}
