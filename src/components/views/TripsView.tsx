"use client";

import { useState } from "react";
import { Plus, Map, Calendar, Share2, Trash2, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import type { Trip } from "@/lib/types";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import TripDetailView from "./TripDetailView";

// 더미 데이터 (Supabase 연결 전)
const DEMO_TRIPS: Trip[] = [
  {
    id: "1",
    user_id: "demo",
    title: "오사카 벚꽃 여행 🌸",
    destination: "일본 오사카",
    description: "벚꽃 시즌에 가는 오사카 3박 4일",
    start_date: "2025-04-01",
    end_date: "2025-04-04",
    cover_emoji: "🌸",
    cover_color: "#FFB347",
    is_shared: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    user_id: "demo",
    title: "제주도 힐링 여행 🌊",
    destination: "제주도",
    description: "여름 제주 4박 5일 힐링",
    start_date: "2025-07-20",
    end_date: "2025-07-24",
    cover_emoji: "🌊",
    cover_color: "#B5D8F7",
    is_shared: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const COVER_COLORS = [
  "#FFB347", "#B5D8F7", "#F7C5D5", "#C8E6C9",
  "#E1BEE7", "#FFECB3", "#B2EBF2", "#FFCCBC",
];

const COVER_EMOJIS = ["🌸", "🌊", "🗺️", "🏔️", "🌅", "🏖️", "🌃", "🍜", "✈️", "🎡"];

function TripCard({ trip, onClick }: { trip: Trip; onClick: () => void }) {
  const startDate = trip.start_date
    ? format(new Date(trip.start_date), "M월 d일", { locale: ko })
    : null;
  const endDate = trip.end_date
    ? format(new Date(trip.end_date), "M월 d일", { locale: ko })
    : null;

  const days =
    trip.start_date && trip.end_date
      ? Math.ceil(
          (new Date(trip.end_date).getTime() - new Date(trip.start_date).getTime()) /
            (1000 * 60 * 60 * 24)
        ) + 1
      : null;

  return (
    <button
      id={`trip-card-${trip.id}`}
      className="cute-card w-full text-left overflow-hidden animate-fade-in-up"
      onClick={onClick}
    >
      {/* 커버 헤더 */}
      <div
        className="h-28 flex items-end p-4 relative"
        style={{ background: `linear-gradient(135deg, ${trip.cover_color}aa, ${trip.cover_color}55)` }}
      >
        <span className="text-5xl absolute top-4 right-4 opacity-80">{trip.cover_emoji}</span>
        {trip.is_shared && (
          <span className="flex items-center gap-1 text-xs bg-white/70 backdrop-blur-sm rounded-full px-2 py-1 font-semibold text-foreground/70">
            <Share2 size={10} /> 공유중
          </span>
        )}
      </div>

      {/* 내용 */}
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-base text-foreground leading-tight">{trip.title}</h3>
            {trip.destination && (
              <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                <Map size={10} />
                {trip.destination}
              </p>
            )}
          </div>
          <ChevronRight size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" />
        </div>

        {startDate && (
          <div className="flex items-center gap-1 mt-2">
            <Calendar size={12} className="text-primary" />
            <span className="text-xs text-muted-foreground font-medium">
              {startDate}
              {endDate && ` ~ ${endDate}`}
              {days && ` (${days - 1}박 ${days}일)`}
            </span>
          </div>
        )}
      </div>
    </button>
  );
}

export default function TripsView() {
  const [trips, setTrips] = useState<Trip[]>(DEMO_TRIPS);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTrip, setNewTrip] = useState({
    title: "",
    destination: "",
    start_date: "",
    end_date: "",
    cover_emoji: "✈️",
    cover_color: "#FFB347",
  });

  const selectedTrip = trips.find((t) => t.id === selectedTripId);

  if (selectedTrip) {
    return <TripDetailView trip={selectedTrip} onBack={() => setSelectedTripId(null)} />;
  }

  const handleAdd = () => {
    if (!newTrip.title.trim()) {
      toast.error("여행 이름을 입력해주세요!");
      return;
    }
    const trip: Trip = {
      id: Date.now().toString(),
      user_id: "demo",
      title: newTrip.title,
      destination: newTrip.destination || null,
      description: null,
      start_date: newTrip.start_date || null,
      end_date: newTrip.end_date || null,
      cover_emoji: newTrip.cover_emoji,
      cover_color: newTrip.cover_color,
      is_shared: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTrips((prev) => [trip, ...prev]);
    setNewTrip({ title: "", destination: "", start_date: "", end_date: "", cover_emoji: "✈️", cover_color: "#FFB347" });
    setIsAddOpen(false);
    toast.success("여행 계획이 추가됐어요! ✈️");
  };

  return (
    <div className="scroll-area">
      <div className="p-4 space-y-4 pb-6">
        {/* 통계 배너 */}
        <div className="flex gap-3">
          <div className="cute-card flex-1 p-4 text-center">
            <p className="text-2xl font-black text-primary">{trips.length}</p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">여행 계획</p>
          </div>
          <div className="cute-card flex-1 p-4 text-center">
            <p className="text-2xl font-black" style={{ color: "var(--sky)" }}>
              {trips.filter((t) => t.is_shared).length}
            </p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">공유 중</p>
          </div>
          <div className="cute-card flex-1 p-4 text-center">
            <p className="text-2xl font-black" style={{ color: "var(--mint)" }}>
              {trips.filter((t) => t.start_date && new Date(t.start_date) > new Date()).length}
            </p>
            <p className="text-xs text-muted-foreground font-semibold mt-0.5">예정 여행</p>
          </div>
        </div>

        {/* 여행 목록 */}
        {trips.length === 0 ? (
          <div className="empty-state">
            <span className="text-6xl animate-wiggle">✈️</span>
            <div>
              <p className="font-bold text-foreground">아직 여행 계획이 없어요</p>
              <p className="text-sm text-muted-foreground mt-1">첫 여행을 계획해볼까요?</p>
            </div>
          </div>
        ) : (
          trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onClick={() => setSelectedTripId(trip.id)} />
          ))
        )}

        {/* 추가 버튼 */}
        <button
          id="add-trip-btn"
          className="w-full btn-primary py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus size={20} />
          새 여행 계획 추가
        </button>
      </div>

      {/* 여행 추가 다이얼로그 */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">✈️ 새 여행 계획</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            {/* 이모지 & 색상 선택 */}
            <div className="p-4 rounded-2xl border border-border bg-muted/30">
              <div className="flex flex-wrap gap-2 mb-3">
                {COVER_EMOJIS.map((e) => (
                  <button
                    key={e}
                    className={`text-2xl p-1.5 rounded-xl transition-all ${newTrip.cover_emoji === e ? "bg-primary/20 scale-110" : "hover:bg-muted"}`}
                    onClick={() => setNewTrip((p) => ({ ...p, cover_emoji: e }))}
                  >
                    {e}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 flex-wrap">
                {COVER_COLORS.map((c) => (
                  <button
                    key={c}
                    className={`w-7 h-7 rounded-full transition-all ${newTrip.cover_color === c ? "scale-125 ring-2 ring-foreground/30" : ""}`}
                    style={{ background: c }}
                    onClick={() => setNewTrip((p) => ({ ...p, cover_color: c }))}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="trip-title" className="font-semibold text-sm">여행 이름 *</Label>
              <Input
                id="trip-title"
                className="cute-input"
                placeholder="오사카 벚꽃 여행 🌸"
                value={newTrip.title}
                onChange={(e) => setNewTrip((p) => ({ ...p, title: e.target.value }))}
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="trip-dest" className="font-semibold text-sm">목적지</Label>
              <Input
                id="trip-dest"
                className="cute-input"
                placeholder="일본 오사카"
                value={newTrip.destination}
                onChange={(e) => setNewTrip((p) => ({ ...p, destination: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="trip-start" className="font-semibold text-sm">출발일</Label>
                <Input
                  id="trip-start"
                  type="date"
                  className="cute-input"
                  value={newTrip.start_date}
                  onChange={(e) => setNewTrip((p) => ({ ...p, start_date: e.target.value }))}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="trip-end" className="font-semibold text-sm">귀국일</Label>
                <Input
                  id="trip-end"
                  type="date"
                  className="cute-input"
                  value={newTrip.end_date}
                  onChange={(e) => setNewTrip((p) => ({ ...p, end_date: e.target.value }))}
                />
              </div>
            </div>

            <button
              id="confirm-add-trip"
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAdd}
            >
              여행 추가하기 🎉
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
