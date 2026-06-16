"use client";

import { useState } from "react";
import { Plus, Star, MapPin, ShoppingBag, Utensils, Zap, MoreHorizontal, Bookmark, Check, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { Wishlist, WishlistItem } from "@/lib/types";
import WishlistDetailView from "./WishlistDetailView";

type Category = "place" | "food" | "shopping" | "activity" | "other";

const CATEGORY_CONFIG: Record<Category, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  place:    { label: "장소",   icon: MapPin,     color: "text-sky-600",    bg: "bg-sky-50" },
  food:     { label: "맛집",   icon: Utensils,   color: "text-orange-500", bg: "bg-orange-50" },
  shopping: { label: "쇼핑",   icon: ShoppingBag,color: "text-purple-500", bg: "bg-purple-50" },
  activity: { label: "활동",   icon: Zap,        color: "text-green-500",  bg: "bg-green-50" },
  other:    { label: "기타",   icon: Star,       color: "text-yellow-500", bg: "bg-yellow-50" },
};

// 더미 데이터
const DEMO_WISHLISTS: (Wishlist & { items: WishlistItem[] })[] = [
  {
    id: "w1",
    user_id: "demo",
    title: "오사카 먹방 리스트",
    category: "food",
    is_shared: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    items: [
      { id: "wi1", wishlist_id: "w1", title: "이치란 라멘", description: "도톤보리 본점", url: null, image_url: null, is_bookmarked: true, is_completed: false, order_index: 0, created_at: new Date().toISOString() },
      { id: "wi2", wishlist_id: "w1", title: "타코야키 맛집", description: "신사이바시", url: null, image_url: null, is_bookmarked: false, is_completed: true, order_index: 1, created_at: new Date().toISOString() },
      { id: "wi3", wishlist_id: "w1", title: "오사카 오코노미야키", description: "", url: null, image_url: null, is_bookmarked: false, is_completed: false, order_index: 2, created_at: new Date().toISOString() },
    ],
  },
  {
    id: "w2",
    user_id: "demo",
    title: "가고 싶은 곳",
    category: "place",
    is_shared: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    items: [
      { id: "wi4", wishlist_id: "w2", title: "유니버설 스튜디오 재팬", description: "USJ", url: "https://www.usj.co.jp/web/ko/kr", image_url: null, is_bookmarked: true, is_completed: false, order_index: 0, created_at: new Date().toISOString() },
      { id: "wi5", wishlist_id: "w2", title: "오사카성", description: "역사 명소", url: null, image_url: null, is_bookmarked: false, is_completed: false, order_index: 1, created_at: new Date().toISOString() },
    ],
  },
];

function WishlistCard({
  list,
  onClick,
}: {
  list: Wishlist & { items: WishlistItem[] };
  onClick: () => void;
}) {
  const cfg = CATEGORY_CONFIG[list.category];
  const Icon = cfg.icon;
  const completed = list.items.filter((i) => i.is_completed).length;

  return (
    <button
      onClick={onClick}
      className="cute-card w-full text-left overflow-hidden animate-fade-in-up hover:bg-muted/30 transition-colors"
    >
      {/* 헤더 */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${cfg.bg}`}>
            <Icon size={20} className={cfg.color} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-foreground">{list.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{completed}/{list.items.length}개 완료</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          {list.is_shared && (
            <Badge className="cute-badge bg-sky-light text-sky-600 border-0 text-[10px] px-2 py-0.5">공유</Badge>
          )}
          <MoreHorizontal size={18} className="text-muted-foreground/50 mt-1" />
        </div>
      </div>
    </button>
  );
}

export default function WishlistView() {
  const [lists, setLists] = useState(DEMO_WISHLISTS);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newList, setNewList] = useState({ title: "", category: "place" as Category });
  const [activeFilter, setActiveFilter] = useState<Category | "all">("all");

  const selectedList = lists.find((l) => l.id === selectedListId);

  if (selectedList) {
    return (
      <WishlistDetailView
        wishlist={selectedList}
        onBack={() => setSelectedListId(null)}
        onUpdate={(updated) => {
          setLists((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
        }}
      />
    );
  }



  const handleAddList = () => {
    if (!newList.title.trim()) {
      toast.error("리스트 이름을 입력해주세요!");
      return;
    }
    const list = {
      id: Date.now().toString(),
      user_id: "demo",
      title: newList.title,
      category: newList.category,
      is_shared: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      items: [],
    };
    setLists((prev) => [list, ...prev]);
    setNewList({ title: "", category: "place" });
    setIsAddOpen(false);
    toast.success("위시리스트가 추가됐어요! ⭐");
  };

  const filtered = activeFilter === "all" ? lists : lists.filter((l) => l.category === activeFilter);

  return (
    <div className="scroll-area">
      <div className="p-4 space-y-4 pb-6">
        {/* 카테고리 필터 */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
          <button
            onClick={() => setActiveFilter("all")}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${activeFilter === "all" ? "bg-primary text-white shadow-md" : "bg-muted text-muted-foreground hover:bg-secondary"}`}
          >
            전체
          </button>
          {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
            const Icon = cfg.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveFilter(key as Category)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-all ${activeFilter === key ? "bg-primary text-white shadow-md" : "bg-muted text-muted-foreground hover:bg-secondary"}`}
              >
                <Icon size={12} />
                {cfg.label}
              </button>
            );
          })}
        </div>

        {/* 북마크된 아이템 하이라이트 */}
        {lists.flatMap(l => l.items).filter(i => i.is_bookmarked).length > 0 && (
          <div className="cute-card p-4 bg-gradient-to-r from-yellow-50 to-orange-50">
            <h4 className="font-bold text-sm flex items-center gap-1.5 mb-2">
              <Bookmark size={14} className="text-yellow-500" fill="currentColor" />
              북마크한 항목
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {lists.flatMap(l => l.items).filter(i => i.is_bookmarked).map(item => (
                <span key={item.id} className="text-xs bg-white rounded-full px-3 py-1 font-semibold border border-yellow-100">
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 위시리스트 목록 */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <span className="text-6xl">⭐</span>
            <div>
              <p className="font-bold text-foreground">아직 위시리스트가 없어요</p>
              <p className="text-sm text-muted-foreground mt-1">원하는 것들을 모아볼까요?</p>
            </div>
          </div>
        ) : (
          filtered.map((list) => (
            <WishlistCard
              key={list.id}
              list={list}
              onClick={() => setSelectedListId(list.id)}
            />
          ))
        )}

        {/* 추가 버튼 */}
        <button
          id="add-wishlist-btn"
          className="w-full btn-primary py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus size={20} />
          새 위시리스트 추가
        </button>
      </div>

      {/* 추가 다이얼로그 */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">⭐ 새 위시리스트</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1">
              <Label htmlFor="wl-title" className="font-semibold text-sm">리스트 이름 *</Label>
              <Input id="wl-title" className="cute-input" placeholder="오사카 먹방 리스트" value={newList.title}
                onChange={(e) => setNewList((p) => ({ ...p, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label className="font-semibold text-sm">카테고리</Label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
                  const Icon = cfg.icon;
                  return (
                    <button key={key}
                      onClick={() => setNewList((p) => ({ ...p, category: key as Category }))}
                      className={`flex items-center gap-2 p-3 rounded-2xl border-2 transition-all font-semibold text-sm ${newList.category === key ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}
                    >
                      <Icon size={16} /> {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <button id="confirm-add-wishlist" className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base" onClick={handleAddList}>
              추가하기 ✨
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
