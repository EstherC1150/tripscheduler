"use client";

import { useState } from "react";
import {
  Plus,
  Check,
  Share2,
  ExternalLink,
  Trash2,
  ShoppingBag,
  Tag,
  Link2,
  DollarSign,
  Shirt,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  Gift,
  Package,
  ChevronDown,
  ChevronUp,
  Copy,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type ShoppingCategory = "clothes" | "electronics" | "beauty" | "food" | "gift" | "other";

interface ShoppingItem {
  id: string;
  title: string;
  price: string;
  url: string;
  memo: string;
  category: ShoppingCategory;
  is_purchased: boolean;
  is_shared: boolean;
  created_at: string;
}

interface ShoppingList {
  id: string;
  title: string;
  emoji: string;
  items: ShoppingItem[];
  is_shared: boolean;
}

const CATEGORY_CONFIG: Record<
  ShoppingCategory,
  { label: string; icon: React.ElementType; color: string; bg: string }
> = {
  clothes:     { label: "의류",   icon: Shirt,             color: "text-pink-500",   bg: "bg-pink-50" },
  electronics: { label: "전자기기", icon: Smartphone,       color: "text-blue-500",   bg: "bg-blue-50" },
  beauty:      { label: "뷰티",   icon: Sparkles,          color: "text-purple-500", bg: "bg-purple-50" },
  food:        { label: "먹거리", icon: UtensilsCrossed,    color: "text-orange-500", bg: "bg-orange-50" },
  gift:        { label: "선물",   icon: Gift,              color: "text-red-400",    bg: "bg-red-50" },
  other:       { label: "기타",   icon: Package,           color: "text-gray-500",   bg: "bg-gray-100" },
};

// 더미 데이터
const DEMO_LISTS: ShoppingList[] = [
  {
    id: "sl1",
    title: "일본 여행 쇼핑 리스트",
    emoji: "🇯🇵",
    is_shared: true,
    items: [
      {
        id: "si1", title: "무인양품 아로마 디퓨저", price: "4,900엔",
        url: "https://www.muji.com", memo: "긴자 본점에서 사기", category: "other",
        is_purchased: false, is_shared: true, created_at: new Date().toISOString(),
      },
      {
        id: "si2", title: "유니클로 에어리즘 이너", price: "990엔",
        url: "", memo: "S사이즈 2장", category: "clothes",
        is_purchased: true, is_shared: true, created_at: new Date().toISOString(),
      },
      {
        id: "si3", title: "로이스 초콜릿", price: "800엔",
        url: "", memo: "선물용 3박스", category: "food",
        is_purchased: false, is_shared: true, created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "sl2",
    title: "갖고 싶은 것들",
    emoji: "💛",
    is_shared: false,
    items: [
      {
        id: "si4", title: "에어팟 프로 2", price: "359,000원",
        url: "https://www.apple.com/kr/airpods-pro/", memo: "다음 달에 사기",
        category: "electronics", is_purchased: false, is_shared: false,
        created_at: new Date().toISOString(),
      },
      {
        id: "si5", title: "이솝 핸드크림 세트", price: "95,000원",
        url: "", memo: "생일 선물로 받고 싶다", category: "beauty",
        is_purchased: false, is_shared: false, created_at: new Date().toISOString(),
      },
    ],
  },
];

/* ─── 아이템 카드 ──────────────────────────────── */
function ShoppingItemCard({
  item,
  onToggle,
  onDelete,
}: {
  item: ShoppingItem;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const cfg = CATEGORY_CONFIG[item.category];
  const Icon = cfg.icon;

  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-2xl transition-all group ${
        item.is_purchased ? "opacity-50" : "hover:bg-muted/40"
      }`}
    >
      {/* 체크 */}
      <button
        onClick={onToggle}
        className={`cute-checkbox mt-0.5 ${item.is_purchased ? "checked" : ""}`}
        aria-label="구매 완료"
      >
        {item.is_purchased && <Check size={13} className="text-white" strokeWidth={3} />}
      </button>

      {/* 내용 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md ${cfg.bg} ${cfg.color}`}
          >
            <Icon size={10} />
            {cfg.label}
          </span>
          {item.is_shared && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-sky-light text-sky-600">
              <Share2 size={8} />
              공유
            </span>
          )}
        </div>

        <p className={`text-sm font-bold leading-snug ${item.is_purchased ? "line-through" : ""}`}>
          {item.title}
        </p>

        {item.price && (
          <p className="text-xs font-extrabold text-primary mt-0.5">{item.price}</p>
        )}

        {item.memo && (
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.memo}</p>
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

      {/* 삭제 */}
      <button
        onClick={onDelete}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive hover:bg-red-50 transition-all mt-0.5"
        aria-label="삭제"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
}

/* ─── 리스트 카드 ──────────────────────────────── */
function ShoppingListCard({
  list,
  onToggleItem,
  onDeleteItem,
  onAddItem,
  onShareList,
}: {
  list: ShoppingList;
  onToggleItem: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
  onAddItem: (listId: string) => void;
  onShareList: (listId: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const purchased = list.items.filter((i) => i.is_purchased).length;
  const total = list.items.length;
  const totalPrice = list.items
    .filter((i) => !i.is_purchased)
    .map((i) => {
      const num = parseInt(i.price.replace(/[^0-9]/g, ""), 10);
      return isNaN(num) ? 0 : num;
    })
    .reduce((a, b) => a + b, 0);

  return (
    <div className="cute-card overflow-hidden animate-fade-in-up">
      {/* 헤더 */}
      <button
        className="w-full p-4 pb-3 flex items-center justify-between text-left"
        onClick={() => setCollapsed(!collapsed)}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{list.emoji}</span>
          <div>
            <h3 className="font-bold text-sm text-foreground">{list.title}</h3>
            <p className="text-xs text-muted-foreground">
              {purchased}/{total}개 구매 완료
              {totalPrice > 0 && ` · 남은 예상 ${totalPrice.toLocaleString()}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {list.is_shared && (
            <Badge className="cute-badge bg-sky-light text-sky-600 border-0 text-[10px]">
              공유중
            </Badge>
          )}
          {collapsed ? (
            <ChevronDown size={16} className="text-muted-foreground" />
          ) : (
            <ChevronUp size={16} className="text-muted-foreground" />
          )}
        </div>
      </button>

      {/* 프로그레스 */}
      {total > 0 && (
        <div className="px-4 pb-2">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(purchased / total) * 100}%`,
                background:
                  purchased === total
                    ? "linear-gradient(90deg, #4ade80, #22c55e)"
                    : "linear-gradient(90deg, var(--peach), oklch(0.78 0.14 45))",
              }}
            />
          </div>
        </div>
      )}

      {/* 아이템 */}
      {!collapsed && (
        <div className="px-2 pb-2 space-y-0.5">
          {list.items.map((item) => (
            <ShoppingItemCard
              key={item.id}
              item={item}
              onToggle={() => onToggleItem(item.id)}
              onDelete={() => onDeleteItem(item.id)}
            />
          ))}

          {/* 버튼 행 */}
          <div className="flex gap-2 p-2 pt-1">
            <button
              onClick={() => onAddItem(list.id)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-dashed border-border text-muted-foreground text-xs font-bold hover:border-primary hover:text-primary transition-colors"
            >
              <Plus size={14} />
              아이템 추가
            </button>
            <button
              onClick={() => onShareList(list.id)}
              className="flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-sky-light text-sky-600 text-xs font-bold hover:bg-sky-200 transition-colors"
            >
              <Share2 size={13} />
              공유
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── 메인 뷰 ──────────────────────────────── */
export default function ShoppingView() {
  const [lists, setLists] = useState<ShoppingList[]>(DEMO_LISTS);

  // 리스트 추가
  const [isNewListOpen, setIsNewListOpen] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [newListEmoji, setNewListEmoji] = useState("🛍️");
  const LIST_EMOJIS = ["🛍️", "💛", "🇯🇵", "🇰🇷", "🎁", "👗", "📱", "💄", "🍫", "✨"];

  // 아이템 추가
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [targetListId, setTargetListId] = useState<string | null>(null);
  const [newItem, setNewItem] = useState({
    title: "",
    price: "",
    url: "",
    memo: "",
    category: "other" as ShoppingCategory,
  });

  /* ── 핸들러 ── */
  const handleToggleItem = (listId: string, itemId: string) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? {
              ...l,
              items: l.items.map((i) =>
                i.id === itemId ? { ...i, is_purchased: !i.is_purchased } : i
              ),
            }
          : l
      )
    );
  };

  const handleDeleteItem = (listId: string, itemId: string) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId ? { ...l, items: l.items.filter((i) => i.id !== itemId) } : l
      )
    );
    toast.success("삭제했어요!");
  };

  const openAddItem = (listId: string) => {
    setTargetListId(listId);
    setNewItem({ title: "", price: "", url: "", memo: "", category: "other" });
    setIsAddItemOpen(true);
  };

  const handleAddItem = () => {
    if (!newItem.title.trim()) {
      toast.error("물품 이름을 입력해주세요!");
      return;
    }
    const item: ShoppingItem = {
      id: Date.now().toString(),
      title: newItem.title,
      price: newItem.price,
      url: newItem.url,
      memo: newItem.memo,
      category: newItem.category,
      is_purchased: false,
      is_shared: false,
      created_at: new Date().toISOString(),
    };
    setLists((prev) =>
      prev.map((l) =>
        l.id === targetListId ? { ...l, items: [...l.items, item] } : l
      )
    );
    setIsAddItemOpen(false);
    toast.success("아이템이 추가됐어요! 🛍️");
  };

  const handleAddList = () => {
    if (!newListTitle.trim()) {
      toast.error("리스트 이름을 입력해주세요!");
      return;
    }
    const list: ShoppingList = {
      id: Date.now().toString(),
      title: newListTitle,
      emoji: newListEmoji,
      items: [],
      is_shared: false,
    };
    setLists((prev) => [list, ...prev]);
    setNewListTitle("");
    setNewListEmoji("🛍️");
    setIsNewListOpen(false);
    toast.success("쇼핑 리스트 추가 완료! 🎉");
  };

  const handleShareList = (listId: string) => {
    setLists((prev) =>
      prev.map((l) => (l.id === listId ? { ...l, is_shared: !l.is_shared } : l))
    );
    toast.success("공유 상태가 변경됐어요!");
  };

  /* ── 통계 ── */
  const totalItems = lists.reduce((a, l) => a + l.items.length, 0);
  const purchasedItems = lists.reduce(
    (a, l) => a + l.items.filter((i) => i.is_purchased).length,
    0
  );
  const sharedLists = lists.filter((l) => l.is_shared).length;

  return (
    <div className="scroll-area">
      <div className="p-4 space-y-4 pb-6">
        {/* 통계 카드 */}
        <div className="flex gap-3">
          <div className="cute-card flex-1 p-4 text-center">
            <p className="text-2xl font-black text-primary">{totalItems}</p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">전체 물품</p>
          </div>
          <div className="cute-card flex-1 p-4 text-center">
            <p className="text-2xl font-black" style={{ color: "var(--mint)" }}>
              {purchasedItems}
            </p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">구매 완료</p>
          </div>
          <div className="cute-card flex-1 p-4 text-center">
            <p className="text-2xl font-black" style={{ color: "var(--sky)" }}>
              {sharedLists}
            </p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">공유 중</p>
          </div>
        </div>

        {/* 리스트 목록 */}
        {lists.length === 0 ? (
          <div className="empty-state">
            <span className="text-6xl animate-wiggle">🛍️</span>
            <div>
              <p className="font-bold text-foreground">아직 쇼핑 리스트가 없어요</p>
              <p className="text-sm text-muted-foreground mt-1">사고 싶은 물건을 정리해볼까요?</p>
            </div>
          </div>
        ) : (
          lists.map((list) => (
            <ShoppingListCard
              key={list.id}
              list={list}
              onToggleItem={(itemId) => handleToggleItem(list.id, itemId)}
              onDeleteItem={(itemId) => handleDeleteItem(list.id, itemId)}
              onAddItem={openAddItem}
              onShareList={handleShareList}
            />
          ))
        )}

        {/* 새 리스트 버튼 */}
        <button
          id="add-shopping-list-btn"
          className="w-full btn-primary py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
          onClick={() => setIsNewListOpen(true)}
        >
          <Plus size={20} />
          새 쇼핑 리스트 추가
        </button>
      </div>

      {/* ── 새 리스트 다이얼로그 ── */}
      <Dialog open={isNewListOpen} onOpenChange={setIsNewListOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">🛍️ 새 쇼핑 리스트</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            {/* 이모지 선택 */}
            <div className="flex flex-wrap gap-2">
              {LIST_EMOJIS.map((e) => (
                <button
                  key={e}
                  className={`text-2xl p-1.5 rounded-xl transition-all ${
                    newListEmoji === e ? "bg-primary/20 scale-110" : "hover:bg-muted"
                  }`}
                  onClick={() => setNewListEmoji(e)}
                >
                  {e}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <Label htmlFor="sl-title" className="font-semibold text-sm">
                리스트 이름 *
              </Label>
              <Input
                id="sl-title"
                className="cute-input"
                placeholder="일본 여행 쇼핑 리스트"
                value={newListTitle}
                onChange={(e) => setNewListTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddList()}
              />
            </div>

            <button
              id="confirm-add-shopping-list"
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAddList}
            >
              추가하기 🎉
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── 아이템 추가 다이얼로그 ── */}
      <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">🛒 물품 추가</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            {/* 카테고리 */}
            <div className="space-y-2">
              <Label className="font-semibold text-sm">카테고리</Label>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
                  const Icon = cfg.icon;
                  return (
                    <button
                      key={key}
                      onClick={() =>
                        setNewItem((p) => ({ ...p, category: key as ShoppingCategory }))
                      }
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 transition-all text-xs font-bold ${
                        newItem.category === key
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      <Icon size={12} />
                      {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 이름 */}
            <div className="space-y-1">
              <Label htmlFor="si-title" className="font-semibold text-sm">
                물품 이름 *
              </Label>
              <Input
                id="si-title"
                className="cute-input"
                placeholder="에어팟 프로 2"
                value={newItem.title}
                onChange={(e) => setNewItem((p) => ({ ...p, title: e.target.value }))}
              />
            </div>

            {/* 가격 */}
            <div className="space-y-1">
              <Label htmlFor="si-price" className="font-semibold text-sm">
                <DollarSign size={12} className="inline mr-1" />
                가격 (선택)
              </Label>
              <Input
                id="si-price"
                className="cute-input"
                placeholder="359,000원"
                value={newItem.price}
                onChange={(e) => setNewItem((p) => ({ ...p, price: e.target.value }))}
              />
            </div>

            {/* 링크 */}
            <div className="space-y-1">
              <Label htmlFor="si-url" className="font-semibold text-sm">
                <Link2 size={12} className="inline mr-1" />
                구매 링크 (선택)
              </Label>
              <Input
                id="si-url"
                className="cute-input"
                placeholder="https://..."
                value={newItem.url}
                onChange={(e) => setNewItem((p) => ({ ...p, url: e.target.value }))}
              />
            </div>

            {/* 메모 */}
            <div className="space-y-1">
              <Label htmlFor="si-memo" className="font-semibold text-sm">
                메모 (선택)
              </Label>
              <Input
                id="si-memo"
                className="cute-input"
                placeholder="다음 달에 사기"
                value={newItem.memo}
                onChange={(e) => setNewItem((p) => ({ ...p, memo: e.target.value }))}
              />
            </div>

            <button
              id="confirm-add-shopping-item"
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAddItem}
            >
              추가하기 ✨
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
