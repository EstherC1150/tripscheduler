"use client";

import { Bell, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  userAvatar?: string;
  userName?: string;
  onSettingsClick?: () => void;
}

export default function AppHeader({
  title,
  subtitle,
  userAvatar,
  userName,
  onSettingsClick,
}: AppHeaderProps) {
  return (
    <header className="safe-top bg-background/80 backdrop-blur-xl border-b border-border/50 px-5 py-3 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-black text-foreground tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-muted-foreground font-medium">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-secondary transition-colors"
          aria-label="알림"
        >
          <Bell size={18} />
        </button>

        {userAvatar || userName ? (
          <button onClick={onSettingsClick} aria-label="설정" className="rounded-full">
            <Avatar className="w-9 h-9 border-2 border-primary/20">
              <AvatarImage src={userAvatar} alt={userName} />
              <AvatarFallback className="bg-peach-light text-peach font-bold text-sm">
                {userName?.slice(0, 2).toUpperCase() ?? "🐾"}
              </AvatarFallback>
            </Avatar>
          </button>
        ) : (
          <button
            onClick={onSettingsClick}
            className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-secondary transition-colors"
            aria-label="설정"
          >
            <Settings size={18} />
          </button>
        )}
      </div>
    </header>
  );
}
