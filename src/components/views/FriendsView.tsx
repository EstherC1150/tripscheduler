"use client";

import { useState } from "react";
import { UserPlus, Search, Share2, Clock, Check, X, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

interface Friend {
  id: string;
  username: string;
  display_name: string;
  avatar_url?: string;
  status: "accepted" | "pending";
  shared_count?: number;
}

// 더미 데이터
const DEMO_FRIENDS: Friend[] = [
  { id: "f1", username: "momo_travel", display_name: "모모 🐱", avatar_url: undefined, status: "accepted", shared_count: 3 },
  { id: "f2", username: "suki_journey", display_name: "수키 🌸", avatar_url: undefined, status: "accepted", shared_count: 1 },
  { id: "f3", username: "luna_wish", display_name: "루나 🌙", avatar_url: undefined, status: "pending", shared_count: 0 },
];

const SHARED_ITEMS = [
  { id: "s1", friend_name: "모모 🐱", item_title: "오사카 먹방 리스트", item_type: "위시리스트", emoji: "⭐" },
  { id: "s2", friend_name: "수키 🌸", item_title: "오사카 벚꽃 여행 🌸", item_type: "여행", emoji: "✈️" },
  { id: "s3", friend_name: "모모 🐱", item_title: "일상 위시리스트", item_type: "위시리스트", emoji: "⭐" },
];

function FriendCard({ friend, onShare }: { friend: Friend; onShare: (friend: Friend) => void }) {
  const initials = friend.display_name.slice(0, 2);
  const avatarColors = ["bg-peach-light", "bg-sky-light", "bg-lavender-light", "bg-mint-light"];
  const colorClass = avatarColors[parseInt(friend.id) % avatarColors.length] ?? "bg-peach-light";

  return (
    <div className="cute-card p-4 flex items-center gap-3 animate-fade-in-up">
      <div className="relative">
        <Avatar className="w-12 h-12 border-2 border-white shadow-md">
          <AvatarImage src={friend.avatar_url} alt={friend.display_name} />
          <AvatarFallback className={`${colorClass} font-bold text-sm`}>
            {initials}
          </AvatarFallback>
        </Avatar>
        {friend.status === "accepted" && (
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm">{friend.display_name}</p>
        <p className="text-xs text-muted-foreground">@{friend.username}</p>
        {friend.status === "accepted" && friend.shared_count !== undefined && friend.shared_count > 0 && (
          <p className="text-xs text-primary font-semibold mt-0.5">{friend.shared_count}개 공유 중</p>
        )}
      </div>

      {friend.status === "pending" ? (
        <div className="flex items-center gap-1.5">
          <Badge className="cute-badge bg-yellow-50 text-yellow-600 border border-yellow-100">
            <Clock size={10} className="mr-1" />
            대기중
          </Badge>
          <button
            className="w-8 h-8 rounded-xl flex items-center justify-center text-destructive hover:bg-red-50 transition-colors"
            aria-label="취소"
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onShare(friend)}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            aria-label="공유"
          >
            <Share2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function FriendsView() {
  const [friends, setFriends] = useState<Friend[]>(DEMO_FRIENDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addUsername, setAddUsername] = useState("");
  const [activeTab, setActiveTab] = useState<"friends" | "shared">("friends");

  const handleAddFriend = () => {
    if (!addUsername.trim()) {
      toast.error("사용자 이름을 입력해주세요!");
      return;
    }
    // 이미 있는지 확인
    if (friends.find((f) => f.username === addUsername)) {
      toast.error("이미 친구거나 요청 중인 사용자예요!");
      return;
    }
    const newFriend: Friend = {
      id: Date.now().toString(),
      username: addUsername,
      display_name: addUsername,
      status: "pending",
      shared_count: 0,
    };
    setFriends((prev) => [...prev, newFriend]);
    setAddUsername("");
    setIsAddOpen(false);
    toast.success(`@${addUsername}님에게 친구 요청을 보냈어요! 🐾`);
  };

  const filtered = friends.filter(
    (f) =>
      f.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const acceptedFriends = filtered.filter((f) => f.status === "accepted");
  const pendingFriends = filtered.filter((f) => f.status === "pending");

  return (
    <div className="scroll-area">
      <div className="p-4 space-y-4 pb-6">
        {/* 검색 */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="friend-search"
            className="cute-input pl-10"
            placeholder="친구 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* 탭 */}
        <div className="flex bg-muted rounded-2xl p-1">
          <button
            onClick={() => setActiveTab("friends")}
            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${activeTab === "friends" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground"}`}
          >
            친구 {acceptedFriends.length}
          </button>
          <button
            onClick={() => setActiveTab("shared")}
            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${activeTab === "shared" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground"}`}
          >
            공유된 항목
          </button>
        </div>

        {activeTab === "friends" ? (
          <>
            {/* 대기 중 */}
            {pendingFriends.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">요청 대기 중</h4>
                <div className="space-y-2">
                  {pendingFriends.map((f) => (
                    <FriendCard key={f.id} friend={f} onShare={() => toast.info("수락 후 공유 가능해요!")} />
                  ))}
                </div>
              </div>
            )}

            {/* 친구 목록 */}
            <div>
              {acceptedFriends.length > 0 && (
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  친구 {acceptedFriends.length}명
                </h4>
              )}
              {acceptedFriends.length === 0 && pendingFriends.length === 0 ? (
                <div className="empty-state">
                  <span className="text-6xl">👥</span>
                  <div>
                    <p className="font-bold text-foreground">아직 친구가 없어요</p>
                    <p className="text-sm text-muted-foreground mt-1">친구를 추가해 같이 공유해봐요!</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {acceptedFriends.map((f) => (
                    <FriendCard
                      key={f.id}
                      friend={f}
                      onShare={() => toast.info(`${f.display_name}에게 공유하기 (준비 중)`)}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* 공유 탭 */
          <div className="space-y-3">
            {SHARED_ITEMS.map((item) => (
              <div key={item.id} className="cute-card p-4 flex items-center gap-3 animate-fade-in-up">
                <span className="text-2xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{item.item_title}</p>
                  <p className="text-xs text-muted-foreground">{item.friend_name}와 공유 · {item.item_type}</p>
                </div>
                <Badge className="cute-badge bg-primary/10 text-primary border-0">{item.item_type}</Badge>
              </div>
            ))}
          </div>
        )}

        {/* 친구 추가 버튼 */}
        <button
          id="add-friend-btn"
          className="w-full btn-primary py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
          onClick={() => setIsAddOpen(true)}
        >
          <UserPlus size={20} />
          친구 추가
        </button>
      </div>

      {/* 친구 추가 다이얼로그 */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="rounded-3xl border-0 shadow-2xl max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">👥 친구 추가</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-sm text-muted-foreground">사용자 이름(@username)으로 검색하세요</p>
            <div className="space-y-1">
              <Input
                id="friend-username"
                className="cute-input"
                placeholder="@username"
                value={addUsername}
                onChange={(e) => setAddUsername(e.target.value.replace(/^@/, ""))}
                onKeyDown={(e) => e.key === "Enter" && handleAddFriend()}
              />
            </div>
            <button
              id="confirm-add-friend"
              className="w-full btn-primary py-3.5 rounded-2xl font-bold text-base"
              onClick={handleAddFriend}
            >
              친구 요청 보내기 🐾
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
