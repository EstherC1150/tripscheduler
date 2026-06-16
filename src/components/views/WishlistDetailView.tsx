"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Check,
  Bookmark,
  ExternalLink,
  Trash2,
  Share2,
  MapPin,
  ShoppingBag,
  Utensils,
  Zap,
  Star,
  Edit3,
  Link2,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { Wishlist, WishlistItem } from "@/lib/types";

type Category = "place" | "food" | "shopping" | "activity" | "other";

const CATEGORY_CONFIG: Record<Category, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  place:    { label: "장소",   icon: MapPin,      color: "text-sky-600",    bg: "bg-sky-50" },
  food:     { label: "맛집",   icon: Utensils,    color: "text-orange-500", bg: "bg-orange-50" },
  shopping: { label: "쇼핑",   icon: ShoppingBag, color: "text-purple-500", bg: "bg-purple-50" },
  activity: { label: "활동",   icon: Zap,         color: "text-green-500",  bg: "bg-green-50" },
  other:    { label: "기타",   icon: Star,        color: "text-yellow-500", bg: "bg-yellow-50" },
};

interface WishlistDetailViewProps {
  wishlist: Wishlist & { items: WishlistItem[] };
  onBack: () => void;
  onUpdate: (updated: Wishlist & { items: WishlistItem[] }) => void;
}

export default function WishlistDetailView({
  wishlist,
  onBack,
  onUpdate,
}: WishlistDetailViewProps) {
  const [items, setItems] = useState<WishlistItem[]>(wishlist.items);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newItem, setNewItem] = useState({ title: "", description: "", url: "" });
  const [filter, setFilter] = useState<"all" | "bookmarked" | "completed">("all");

  const cfg = CATEGORY_CONFIG[wishlist.category];
  const Icon = cfg.icon;
  const completed = items.filter((i) => i.is_completed).length;
  const bookmarked = items.filter((i) => i.is_bookmarked).length;

  const handleToggle = (id: string) => {
    const updated = items.map((i) =>
      i.id === id ? { ...i, is_completed: !i.is_completed } : i
    );
    setItems(updated);
    onUpdate({ ...wishlist, items: updated });
  };

  const handleBookmark = (id: string) => {
    const updated = items.map((i) =>
      i.id === id ? { ...i, is_bookmarked: !i.is_bookmarked } : i
    );
    setItems(updated);
    onUpdate({ ...wishlist, items: updated });
  };

  const handleDelete = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    onUpdate({ ...wishlist, items: updated });
    toast.success("삭제했어요!");
  };

  const handleAdd = () => {
    if (!newItem.title.trim()) {
      toast.error("이름을 입력해주세요!");
      return;
    }
    const item: WishlistItem = {
      id: Date.now().toString(),
      wishlist_id: wishlist.id,
      title: newItem.title,
      description: newItem.description || null,
      url: newItem.url || null,
      image_url: null,
      is_bookmarked: false,
      is_completed: false,
      order_index: items.length,
      created_at: new Date().toISOString(),
    };
    const updated = [...items, item];
    setItems(updated);
    onUpdate({ ...wishlist, items: updated });
    setNewItem({ title: "", description: "", url: "" });
    setIsAddOpen(false);
    toast.success("추가됐어요! ✨");
  };

  const filtered =
    filter === "all"
      ? items
      : filter === "bookmarked"
        ? items.filter((i) => i.is_bookmarked)
        : items.filter((i) => i.is_completed);

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-4 pt-3 pb-4 border-b border-border/50">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center mb-3 hover:bg-secondary transition-colors"
          aria-label="뒤로가기"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${cfg.bg}`}>
            <Icon size={22} className={cfg.color} />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-black">{wishlist.title}</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge className={`cute-badge ${cfg.bg} ${cfg.color} border-0 text-[10px]`}>
                {cfg.label}
              </Badge>
              {wishlist.is_shared && (
                <Badge className="cute-badge bg-sky-light text-sky-600 border-0 text-[10px]">
                  <Share2 size={8} className="mr-0.5" /> 공유
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* 통계 */}
        <div className="flex gap-3 mt-3">
          <div className="flex-1 bg-muted/50 rounded-xl px-3 py-2 text-center">
            <p className="text-lg font-black text-foreground">{items.length}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">전체</p>
          </div>
          <div className="flex-1 bg-green-50 rounded-xl px-3 py-2 text-center">
            <p className="text-lg font-black text-green-500">{completed}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">완료</p>
          </div>
          <div className="flex-1 bg-yellow-50 rounded-xl px-3 py-2 text-center">
            <p className="text-lg font-black text-yellow-500">{bookmarked}</p>
            <p className="text-[10px] text-muted-foreground font-semibold">북마크</p>
          </div>
        </div>

        {/* 필터 */}
        <div className="flex gap-2 mt-3">
          {[
            { key: "all" as const, label: "전체" },
            { key: "bookmarked" as const, label: "⭐ 북마크" },
            { key: "completed" as const, label: "✅ 완료" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === key
                  ? "bg-primary text-white"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 아이템 목록 */}
      <div className="scroll-area">
        <div className="p-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="empty-state py-12">
              <span className="text-5xl">
                {filter === "bookmarked" ? "⭐" : filter === "completed" ? "✅" : "📝"}
              </span>
              <div>
                <p className="font-bold text-foreground">
                  {filter === "all" ? "아직 항목이 없어요" : `${filter === "bookmarked" ? "북마크한" : "완료한"} 항목이 없어요`}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {filter === "all" ? "첫 항목을 추가해볼까요?" : ""}
                </p>
              </div>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`cute-card p-4 flex items-start gap-3 animate-fade-in-up ${
                  item.is_completed ? "opacity-50" : ""
                }`}
              >
                {/* 체크 */}
                <button
                  onClick={() => handleToggle(item.id)}
                  className={`cute-checkbox mt-0.5 ${item.is_completed ? "checked" : ""}`}
                >
                  {item.is_completed && <Check size={13} className="text-white" strokeWidth={3} />}
                </button>

                {/* 내용 */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold ${item.is_completed ? "line-through" : ""}`}>
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-sky-500 font-semibold mt-1 hover:underline"
                    >
                      <ExternalLink size={10} />
                      링크 열기
                    </a>
                  )}
                </div>

                {/* 액션 */}
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => handleBookmark(item.id)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      item.is_bookmarked
                        ? "text-yellow-400 bg-yellow-50"
                        : "text-muted-foreground hover:text-yellow-400 hover:bg-yellow-50"
                    }`}
                  >
                    <Bookmark size={14} fill={item.is_bookmarked ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}

          {/* 추가 버튼 */}
          <button
            className="w-full btn-primary py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
            onClick={() => setIsAddOpen(true)}
          >
            <Plus size={18} />
            항목 추가
          </button>
        </div>
      </div>

      {/* 추가 다이얼로그 */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">✨ 항목 추가</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 pt-2">
            <div className="space-y-1">
              <Label htmlFor="wi-title" className="font-semibold text-sm">이름 *</Label>
              <Input id="wi-title" className="cute-input" placeholder="유니버설 스튜디오"
                value={newItem.title}
                onChange={(e) => setNewItem((p) => ({ ...p, title: e.target.value }))} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="wi-desc" className="font-semibold text-sm">설명</Label>
              <Input id="wi-desc" className="cute-input" placeholder="USJ 어트랙션"
                value={newItem.description}
                onChange={(e) => setNewItem((p) => ({ ...p, description: e.target.value }))} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="wi-url" className="font-semibold text-sm">
                <Link2 size={12} className="inline mr-1" />링크
              </Label>
              <Input id="wi-url" className="cute-input" placeholder="https://..."
                value={newItem.url}
                onChange={(e) => setNewItem((p) => ({ ...p, url: e.target.value }))} />
            </div>
            <button
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAdd}
            >
              추가하기 ⭐
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
