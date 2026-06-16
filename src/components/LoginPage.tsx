"use client";

import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", username: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error("이메일과 비밀번호를 입력해주세요!");
      return;
    }
    setLoading(true);
    // 데모용 딜레이
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success(mode === "login" ? "어서오세요! 🐾" : "가입 완료! 🎉");
    onLogin();
  };

  const handleGuestLogin = () => {
    toast.success("게스트로 둘러볼게요! 🐾");
    onLogin();
  };

  return (
    <div className="login-gradient min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* 배경 블롭 */}
      <div className="bg-blob w-64 h-64 top-0 right-0 translate-x-1/3 -translate-y-1/3"
        style={{ background: "oklch(0.92 0.08 60)" }} />
      <div className="bg-blob w-48 h-48 bottom-20 left-0 -translate-x-1/3"
        style={{ background: "oklch(0.88 0.06 220)" }} />

      {/* 로고 */}
      <div className="text-center mb-8 animate-pop-in relative z-10">
        <div className="w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center mx-auto mb-4"
          style={{ boxShadow: "0 8px 32px oklch(0.72 0.14 60 / 0.3)" }}>
          <span className="text-4xl">🐾</span>
        </div>
        <h1 className="text-3xl font-black text-foreground tracking-tight">PawTrip</h1>
        <p className="text-sm text-muted-foreground mt-1 font-medium">귀여운 여행 플래너</p>
      </div>

      {/* 카드 */}
      <div className="w-full max-w-sm bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 relative z-10 animate-fade-in-up">
        {/* 탭 */}
        <div className="flex bg-muted rounded-2xl p-1 mb-6">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${mode === "login" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground"}`}
          >
            로그인
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${mode === "signup" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground"}`}
          >
            회원가입
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="space-y-1">
              <Label htmlFor="username" className="font-semibold text-sm">사용자 이름</Label>
              <Input
                id="username"
                className="cute-input"
                placeholder="귀여운_여행자"
                value={form.username}
                onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
              />
            </div>
          )}

          <div className="space-y-1">
            <Label htmlFor="email" className="font-semibold text-sm">이메일</Label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                className="cute-input pl-10"
                placeholder="hello@pawtrip.com"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="password" className="font-semibold text-sm">비밀번호</Label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type={showPass ? "text" : "password"}
                className="cute-input pl-10 pr-10"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-label="비밀번호 보기"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {mode === "login" ? "로그인" : "가입하기"}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* 구분선 */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground font-medium">또는</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* 구글 로그인 (미구현 표시) */}
        <button
          id="google-login-btn"
          className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border-2 border-border bg-white hover:bg-muted/50 transition-colors font-bold text-sm mb-3"
          onClick={() => toast.info("구글 로그인은 Supabase 연결 후 활성화돼요!")}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google로 계속하기
        </button>

        {/* 게스트 */}
        <button
          id="guest-btn"
          onClick={handleGuestLogin}
          className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2 font-semibold"
        >
          👀 로그인 없이 둘러보기
        </button>
      </div>

      {/* 하단 문구 */}
      <p className="text-xs text-muted-foreground mt-6 text-center relative z-10">
        귀여운 여행을 함께해요 🐾✈️
      </p>
    </div>
  );
}
