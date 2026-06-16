"use client";

import { useState } from "react";
import { Plus, Check, Trash2, MoreHorizontal, Share2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import type { Checklist, ChecklistItem } from "@/lib/types";

// 더미 데이터
const DEMO_CHECKLISTS: (Checklist & { items: ChecklistItem[] })[] = [
  {
    id: "c1",
    user_id: "demo",
    trip_id: "1",
    title: "오사카 여행 준비물 ✈️",
    is_shared: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    items: [
      { id: "ci1", checklist_id: "c1", content: "여권 확인", is_checked: true, order_index: 0, created_at: new Date().toISOString() },
      { id: "ci2", checklist_id: "c1", content: "비행기 티켓 프린트", is_checked: true, order_index: 1, created_at: new Date().toISOString() },
      { id: "ci3", checklist_id: "c1", content: "환전 (엔화)", is_checked: false, order_index: 2, created_at: new Date().toISOString() },
      { id: "ci4", checklist_id: "c1", content: "해외 데이터 신청", is_checked: false, order_index: 3, created_at: new Date().toISOString() },
      { id: "ci5", checklist_id: "c1", content: "여행자 보험 가입", is_checked: false, order_index: 4, created_at: new Date().toISOString() },
      { id: "ci6", checklist_id: "c1", content: "숙소 예약 확인", is_checked: true, order_index: 5, created_at: new Date().toISOString() },
    ],
  },
  {
    id: "c2",
    user_id: "demo",
    trip_id: null,
    title: "일상 위시리스트 🌟",
    is_shared: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    items: [
      { id: "ci7", checklist_id: "c2", content: "제주도 가기", is_checked: false, order_index: 0, created_at: new Date().toISOString() },
      { id: "ci8", checklist_id: "c2", content: "캠핑 장비 사기", is_checked: false, order_index: 1, created_at: new Date().toISOString() },
    ],
  },
];

function ChecklistCard({
  checklist,
  onToggleItem,
  onDeleteItem,
  onAddItem,
}: {
  checklist: Checklist & { items: ChecklistItem[] };
  onToggleItem: (checklistId: string, itemId: string) => void;
  onDeleteItem: (checklistId: string, itemId: string) => void;
  onAddItem: (checklistId: string, content: string) => void;
}) {
  const [newItem, setNewItem] = useState("");
  const checked = checklist.items.filter((i) => i.is_checked).length;
  const total = checklist.items.length;
  const progress = total > 0 ? (checked / total) * 100 : 0;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    onAddItem(checklist.id, newItem);
    setNewItem("");
  };

  return (
    <div className="cute-card overflow-hidden animate-fade-in-up">
      {/* 헤더 */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold text-sm text-foreground">{checklist.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {checked}/{total}개 완료
            </p>
          </div>
          <div className="flex items-center gap-1">
            {checklist.is_shared && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-sky-light text-sky-600">
                <Share2 size={13} />
              </div>
            )}
          </div>
        </div>

        {/* 프로그레스 바 */}
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              background: progress === 100
                ? "linear-gradient(90deg, #4ade80, #22c55e)"
                : "linear-gradient(90deg, var(--peach), oklch(0.78 0.14 45))",
            }}
          />
        </div>
      </div>

      {/* 체크 아이템 */}
      <div className="px-2 pb-2 space-y-0.5">
        {checklist.items.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl group transition-colors ${item.is_checked ? "opacity-50" : "hover:bg-muted/40"}`}
          >
            <button
              onClick={() => onToggleItem(checklist.id, item.id)}
              className={`cute-checkbox flex-shrink-0 ${item.is_checked ? "checked" : ""}`}
              aria-label="완료 토글"
            >
              {item.is_checked && <Check size={13} className="text-white" strokeWidth={3} />}
            </button>
            <span className={`flex-1 text-sm font-medium ${item.is_checked ? "line-through text-muted-foreground" : ""}`}>
              {item.content}
            </span>
            <button
              onClick={() => onDeleteItem(checklist.id, item.id)}
              className="w-6 h-6 rounded-lg flex items-center justify-center text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive hover:bg-red-50 transition-all"
              aria-label="삭제"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}

        {/* 인라인 추가 */}
        <form onSubmit={handleAdd} className="flex items-center gap-2 p-2">
          <button type="submit" className="w-6 h-6 rounded-lg border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors flex-shrink-0">
            <Plus size={13} />
          </button>
          <input
            type="text"
            className="flex-1 text-sm bg-transparent outline-none placeholder:text-muted-foreground/50 font-medium"
            placeholder="새 항목 추가..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
          />
        </form>
      </div>
    </div>
  );
}

export default function ChecklistView() {
  const [checklists, setChecklists] = useState(DEMO_CHECKLISTS);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newChecklist, setNewChecklist] = useState({ title: "" });

  const handleToggleItem = (checklistId: string, itemId: string) => {
    setChecklists((prev) =>
      prev.map((c) =>
        c.id === checklistId
          ? { ...c, items: c.items.map((i) => i.id === itemId ? { ...i, is_checked: !i.is_checked } : i) }
          : c
      )
    );
  };

  const handleDeleteItem = (checklistId: string, itemId: string) => {
    setChecklists((prev) =>
      prev.map((c) =>
        c.id === checklistId
          ? { ...c, items: c.items.filter((i) => i.id !== itemId) }
          : c
      )
    );
  };

  const handleAddItem = (checklistId: string, content: string) => {
    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      checklist_id: checklistId,
      content,
      is_checked: false,
      order_index: 999,
      created_at: new Date().toISOString(),
    };
    setChecklists((prev) =>
      prev.map((c) =>
        c.id === checklistId ? { ...c, items: [...c.items, newItem] } : c
      )
    );
  };

  const handleAddChecklist = () => {
    if (!newChecklist.title.trim()) {
      toast.error("체크리스트 이름을 입력해주세요!");
      return;
    }
    const checklist = {
      id: Date.now().toString(),
      user_id: "demo",
      trip_id: null,
      title: newChecklist.title,
      is_shared: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      items: [],
    };
    setChecklists((prev) => [checklist, ...prev]);
    setNewChecklist({ title: "" });
    setIsAddOpen(false);
    toast.success("체크리스트가 추가됐어요! ✅");
  };

  const totalItems = checklists.reduce((acc, c) => acc + c.items.length, 0);
  const totalChecked = checklists.reduce((acc, c) => acc + c.items.filter((i) => i.is_checked).length, 0);

  return (
    <div className="scroll-area">
      <div className="p-4 space-y-4 pb-6">
        {/* 전체 진행률 */}
        {totalItems > 0 && (
          <div className="cute-card p-4 bg-gradient-to-r from-orange-50 to-peach-light">
            <div className="flex items-center justify-between mb-2">
              <p className="font-bold text-sm">전체 완료율</p>
              <p className="font-black text-lg text-primary">{Math.round((totalChecked / totalItems) * 100)}%</p>
            </div>
            <div className="h-3 bg-white/60 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(totalChecked / totalItems) * 100}%`,
                  background: "linear-gradient(90deg, var(--peach), oklch(0.78 0.14 45))",
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">{totalChecked}/{totalItems}개 완료</p>
          </div>
        )}

        {/* 체크리스트 목록 */}
        {checklists.length === 0 ? (
          <div className="empty-state">
            <span className="text-6xl">✅</span>
            <div>
              <p className="font-bold text-foreground">아직 체크리스트가 없어요</p>
              <p className="text-sm text-muted-foreground mt-1">할 일을 정리해볼까요?</p>
            </div>
          </div>
        ) : (
          checklists.map((cl) => (
            <ChecklistCard
              key={cl.id}
              checklist={cl}
              onToggleItem={handleToggleItem}
              onDeleteItem={handleDeleteItem}
              onAddItem={handleAddItem}
            />
          ))
        )}

        {/* 추가 버튼 */}
        <button
          id="add-checklist-btn"
          className="w-full btn-primary py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus size={20} />
          새 체크리스트 추가
        </button>
      </div>

      {/* 추가 다이얼로그 */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">✅ 새 체크리스트</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1">
              <Label htmlFor="cl-title" className="font-semibold text-sm">체크리스트 이름 *</Label>
              <Input
                id="cl-title"
                className="cute-input"
                placeholder="오사카 여행 준비물 ✈️"
                value={newChecklist.title}
                onChange={(e) => setNewChecklist({ title: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && handleAddChecklist()}
              />
            </div>
            <button
              id="confirm-add-checklist"
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAddChecklist}
            >
              추가하기 🎉
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
