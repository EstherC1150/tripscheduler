"use client";

import { Map, Star, CheckSquare, ShoppingBag, Users } from "lucide-react";

export type TabId = "trips" | "wishlist" | "checklist" | "shopping" | "friends";

interface TabBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "trips", label: "여행", icon: Map },
  { id: "wishlist", label: "위시", icon: Star },
  { id: "checklist", label: "체크", icon: CheckSquare },
  { id: "shopping", label: "쇼핑", icon: ShoppingBag },
  { id: "friends", label: "친구", icon: Users },
];

export default function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <div className="tab-bar">
      <div className="flex">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`tab-${id}`}
            className={`tab-item ${activeTab === id ? "active" : ""}`}
            onClick={() => onTabChange(id)}
            aria-label={label}
          >
            <div className="tab-icon">
              <Icon size={18} strokeWidth={activeTab === id ? 2.5 : 1.8} />
            </div>
            <span className="tab-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
