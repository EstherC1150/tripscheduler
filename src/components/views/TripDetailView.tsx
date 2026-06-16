"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Map,
  Calendar,
  Clock,
  MapPin,
  Trash2,
  Check,
  Share2,
  Edit3,
  GripVertical,
  StickyNote,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import type { Trip, TripSchedule } from "@/lib/types";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

// 더미 일정 데이터
const DEMO_SCHEDULES: Record<string, TripSchedule[]> = {
  "1": [
    { id: "ts1", trip_id: "1", day_number: 1, time: "09:00", title: "간사이 공항 도착", location: "간사이 공항", notes: "리무진 버스 타고 난바역으로", order_index: 0, created_at: "" },
    { id: "ts2", trip_id: "1", day_number: 1, time: "12:00", title: "이치란 라멘 🍜", location: "도톤보리", notes: "본점에서 먹기!", order_index: 1, created_at: "" },
    { id: "ts3", trip_id: "1", day_number: 1, time: "14:00", title: "도톤보리 산책", location: "도톤보리", notes: "글리코 사진 찍기", order_index: 2, created_at: "" },
    { id: "ts4", trip_id: "1", day_number: 1, time: "18:00", title: "숙소 체크인", location: "난바 호텔", notes: "", order_index: 3, created_at: "" },
    { id: "ts5", trip_id: "1", day_number: 2, time: "10:00", title: "오사카성 관광 🏯", location: "오사카성", notes: "천수각 올라가기", order_index: 0, created_at: "" },
    { id: "ts6", trip_id: "1", day_number: 2, time: "13:00", title: "오코노미야키 점심", location: "신사이바시", notes: "", order_index: 1, created_at: "" },
    { id: "ts7", trip_id: "1", day_number: 2, time: "15:00", title: "신사이바시 쇼핑 🛍️", location: "신사이바시", notes: "무인양품, 유니클로", order_index: 2, created_at: "" },
    { id: "ts8", trip_id: "1", day_number: 3, time: "09:00", title: "USJ 유니버설 스튜디오 🎢", location: "USJ", notes: "Express Pass 필수!", order_index: 0, created_at: "" },
    { id: "ts9", trip_id: "1", day_number: 4, time: "10:00", title: "짐 정리 & 체크아웃", location: "호텔", notes: "", order_index: 0, created_at: "" },
    { id: "ts10", trip_id: "1", day_number: 4, time: "14:00", title: "간사이 공항 출발 ✈️", location: "간사이 공항", notes: "면세점 들르기", order_index: 1, created_at: "" },
  ],
  "2": [
    { id: "ts11", trip_id: "2", day_number: 1, time: "10:00", title: "제주 공항 도착 ✈️", location: "제주 공항", notes: "렌트카 픽업", order_index: 0, created_at: "" },
    { id: "ts12", trip_id: "2", day_number: 1, time: "12:00", title: "흑돼지 점심 🐷", location: "제주시", notes: "", order_index: 1, created_at: "" },
    { id: "ts13", trip_id: "2", day_number: 1, time: "15:00", title: "한라산 트레킹 🏔️", location: "한라산", notes: "어리목 코스", order_index: 2, created_at: "" },
  ],
};

interface TripDetailViewProps {
  trip: Trip;
  onBack: () => void;
}

/* ── 일정 아이템 ── */
function ScheduleItem({
  schedule,
  onDelete,
}: {
  schedule: TripSchedule;
  onDelete: () => void;
}) {
  return (
    <div className="flex gap-3 group animate-fade-in-up">
      {/* 타임라인 */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Clock size={14} className="text-primary" />
        </div>
        <div className="w-0.5 flex-1 bg-border mt-1" />
      </div>

      {/* 내용 */}
      <div className="flex-1 pb-5">
        <div className="cute-card p-3.5">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              {schedule.time && (
                <span className="text-xs font-bold text-primary">{schedule.time}</span>
              )}
              <h4 className="font-bold text-sm mt-0.5">{schedule.title}</h4>
              {schedule.location && (
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                  <MapPin size={10} />
                  {schedule.location}
                </p>
              )}
              {schedule.notes && (
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1 bg-muted/50 rounded-lg px-2 py-1">
                  <StickyNote size={10} className="flex-shrink-0" />
                  {schedule.notes}
                </p>
              )}
            </div>

            <button
              onClick={onDelete}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive hover:bg-red-50 transition-all flex-shrink-0"
              aria-label="삭제"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TripDetailView({ trip, onBack }: TripDetailViewProps) {
  const [schedules, setSchedules] = useState<TripSchedule[]>(
    DEMO_SCHEDULES[trip.id] || []
  );
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    day_number: 1,
    time: "",
    title: "",
    location: "",
    notes: "",
  });

  // 날짜 범위 계산
  const startDate = trip.start_date ? new Date(trip.start_date) : null;
  const endDate = trip.end_date ? new Date(trip.end_date) : null;
  const totalDays =
    startDate && endDate
      ? Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
      : Math.max(...schedules.map((s) => s.day_number), 1);

  // 일자별 그룹핑
  const dayGroups: Record<number, TripSchedule[]> = {};
  for (let d = 1; d <= totalDays; d++) {
    dayGroups[d] = schedules
      .filter((s) => s.day_number === d)
      .sort((a, b) => a.order_index - b.order_index);
  }

  const [activeDay, setActiveDay] = useState(1);

  const handleAddSchedule = () => {
    if (!newSchedule.title.trim()) {
      toast.error("일정 이름을 입력해주세요!");
      return;
    }
    const schedule: TripSchedule = {
      id: Date.now().toString(),
      trip_id: trip.id,
      day_number: newSchedule.day_number,
      time: newSchedule.time || null,
      title: newSchedule.title,
      location: newSchedule.location || null,
      notes: newSchedule.notes || null,
      order_index: (dayGroups[newSchedule.day_number]?.length ?? 0),
      created_at: new Date().toISOString(),
    };
    setSchedules((prev) => [...prev, schedule]);
    setNewSchedule({ day_number: activeDay, time: "", title: "", location: "", notes: "" });
    setIsAddOpen(false);
    toast.success("일정이 추가됐어요! 📝");
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
    toast.success("일정을 삭제했어요!");
  };

  return (
    <div className="flex flex-col h-full">
      {/* 커버 헤더 */}
      <div
        className="relative px-4 pt-3 pb-4"
        style={{
          background: `linear-gradient(135deg, ${trip.cover_color}cc, ${trip.cover_color}44)`,
        }}
      >
        {/* 뒤로가기 */}
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-sm flex items-center justify-center mb-3 hover:bg-white/80 transition-colors"
          aria-label="뒤로가기"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-xl font-black text-foreground leading-tight">{trip.title}</h1>
            {trip.destination && (
              <p className="text-sm text-foreground/70 flex items-center gap-1 mt-1 font-medium">
                <Map size={12} />
                {trip.destination}
              </p>
            )}
            {startDate && (
              <p className="text-xs text-foreground/60 flex items-center gap-1 mt-1 font-medium">
                <Calendar size={10} />
                {format(startDate, "yyyy.MM.dd (eee)", { locale: ko })}
                {endDate && ` ~ ${format(endDate, "MM.dd (eee)", { locale: ko })}`}
                {totalDays > 0 && ` · ${totalDays - 1}박 ${totalDays}일`}
              </p>
            )}
          </div>
          <span className="text-5xl opacity-60">{trip.cover_emoji}</span>
        </div>

        {/* 공유 상태 */}
        {trip.is_shared && (
          <div className="flex items-center gap-1 mt-2">
            <span className="flex items-center gap-1 text-xs bg-white/60 backdrop-blur-sm rounded-full px-2.5 py-1 font-semibold">
              <Share2 size={10} /> 친구와 공유 중
            </span>
          </div>
        )}
      </div>

      {/* 일자 탭 */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto border-b border-border/50">
        {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
          const dayDate = startDate
            ? format(new Date(startDate.getTime() + (day - 1) * 86400000), "M/d", { locale: ko })
            : null;
          const count = dayGroups[day]?.length ?? 0;

          return (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-shrink-0 px-4 py-2 rounded-2xl text-sm font-bold transition-all ${
                activeDay === day
                  ? "bg-primary text-white shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              <div>Day {day}</div>
              {dayDate && (
                <div className={`text-[10px] mt-0.5 ${activeDay === day ? "text-white/80" : "text-muted-foreground"}`}>
                  {dayDate}
                </div>
              )}
              {count > 0 && (
                <div className={`text-[10px] ${activeDay === day ? "text-white/70" : "text-muted-foreground/60"}`}>
                  {count}개 일정
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* 일정 목록 */}
      <div className="scroll-area">
        <div className="p-4">
          {(dayGroups[activeDay]?.length ?? 0) === 0 ? (
            <div className="empty-state py-12">
              <span className="text-5xl">📝</span>
              <div>
                <p className="font-bold text-foreground">Day {activeDay} 일정이 없어요</p>
                <p className="text-sm text-muted-foreground mt-1">첫 일정을 추가해볼까요?</p>
              </div>
            </div>
          ) : (
            <div>
              {dayGroups[activeDay]?.map((schedule) => (
                <ScheduleItem
                  key={schedule.id}
                  schedule={schedule}
                  onDelete={() => handleDeleteSchedule(schedule.id)}
                />
              ))}
            </div>
          )}

          {/* 일정 추가 버튼 */}
          <button
            id="add-schedule-btn"
            className="w-full btn-primary py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 mt-2"
            onClick={() => {
              setNewSchedule((p) => ({ ...p, day_number: activeDay }));
              setIsAddOpen(true);
            }}
          >
            <Plus size={18} />
            Day {activeDay} 일정 추가
          </button>
        </div>
      </div>

      {/* 일정 추가 다이얼로그 */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">📝 일정 추가</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 pt-2">
            {/* Day 선택 */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => (
                <button
                  key={day}
                  onClick={() => setNewSchedule((p) => ({ ...p, day_number: day }))}
                  className={`flex-shrink-0 w-12 h-12 rounded-2xl font-bold text-sm transition-all ${
                    newSchedule.day_number === day
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  D{day}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <Label htmlFor="sched-title" className="font-semibold text-sm">일정 이름 *</Label>
              <Input id="sched-title" className="cute-input" placeholder="이치란 라멘 🍜"
                value={newSchedule.title}
                onChange={(e) => setNewSchedule((p) => ({ ...p, title: e.target.value }))} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="sched-time" className="font-semibold text-sm">시간</Label>
                <Input id="sched-time" type="time" className="cute-input"
                  value={newSchedule.time}
                  onChange={(e) => setNewSchedule((p) => ({ ...p, time: e.target.value }))} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="sched-loc" className="font-semibold text-sm">장소</Label>
                <Input id="sched-loc" className="cute-input" placeholder="도톤보리"
                  value={newSchedule.location}
                  onChange={(e) => setNewSchedule((p) => ({ ...p, location: e.target.value }))} />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="sched-notes" className="font-semibold text-sm">메모</Label>
              <Input id="sched-notes" className="cute-input" placeholder="본점에서 먹기!"
                value={newSchedule.notes}
                onChange={(e) => setNewSchedule((p) => ({ ...p, notes: e.target.value }))} />
            </div>

            <button
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAddSchedule}
            >
              추가하기 📝
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
