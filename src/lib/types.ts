export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          display_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
        };
        Update: {
          username?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
        };
      };
      trips: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          destination: string | null;
          description: string | null;
          start_date: string | null;
          end_date: string | null;
          cover_emoji: string;
          cover_color: string;
          is_shared: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          title: string;
          destination?: string | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          cover_emoji?: string;
          cover_color?: string;
          is_shared?: boolean;
        };
        Update: {
          title?: string;
          destination?: string | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          cover_emoji?: string;
          cover_color?: string;
          is_shared?: boolean;
        };
      };
      trip_schedules: {
        Row: {
          id: string;
          trip_id: string;
          day_number: number;
          time: string | null;
          title: string;
          location: string | null;
          notes: string | null;
          order_index: number;
          created_at: string;
        };
        Insert: {
          trip_id: string;
          day_number: number;
          time?: string | null;
          title: string;
          location?: string | null;
          notes?: string | null;
          order_index?: number;
        };
        Update: {
          day_number?: number;
          time?: string | null;
          title?: string;
          location?: string | null;
          notes?: string | null;
          order_index?: number;
        };
      };
      wishlists: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          category: "place" | "food" | "shopping" | "activity" | "other";
          is_shared: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          title: string;
          category?: "place" | "food" | "shopping" | "activity" | "other";
          is_shared?: boolean;
        };
        Update: {
          title?: string;
          category?: "place" | "food" | "shopping" | "activity" | "other";
          is_shared?: boolean;
        };
      };
      wishlist_items: {
        Row: {
          id: string;
          wishlist_id: string;
          title: string;
          description: string | null;
          url: string | null;
          image_url: string | null;
          is_bookmarked: boolean;
          is_completed: boolean;
          order_index: number;
          created_at: string;
        };
        Insert: {
          wishlist_id: string;
          title: string;
          description?: string | null;
          url?: string | null;
          image_url?: string | null;
          is_bookmarked?: boolean;
          is_completed?: boolean;
          order_index?: number;
        };
        Update: {
          title?: string;
          description?: string | null;
          url?: string | null;
          image_url?: string | null;
          is_bookmarked?: boolean;
          is_completed?: boolean;
          order_index?: number;
        };
      };
      checklists: {
        Row: {
          id: string;
          user_id: string;
          trip_id: string | null;
          title: string;
          is_shared: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          trip_id?: string | null;
          title: string;
          is_shared?: boolean;
        };
        Update: {
          trip_id?: string | null;
          title?: string;
          is_shared?: boolean;
        };
      };
      checklist_items: {
        Row: {
          id: string;
          checklist_id: string;
          content: string;
          is_checked: boolean;
          order_index: number;
          created_at: string;
        };
        Insert: {
          checklist_id: string;
          content: string;
          is_checked?: boolean;
          order_index?: number;
        };
        Update: {
          content?: string;
          is_checked?: boolean;
          order_index?: number;
        };
      };
      friendships: {
        Row: {
          id: string;
          requester_id: string;
          addressee_id: string;
          status: "pending" | "accepted" | "blocked";
          created_at: string;
        };
        Insert: {
          requester_id: string;
          addressee_id: string;
          status?: "pending" | "accepted" | "blocked";
        };
        Update: {
          status?: "pending" | "accepted" | "blocked";
        };
      };
      shared_items: {
        Row: {
          id: string;
          owner_id: string;
          friend_id: string;
          item_type: "trip" | "wishlist" | "checklist";
          item_id: string;
          permission: "view" | "edit";
          created_at: string;
        };
        Insert: {
          owner_id: string;
          friend_id: string;
          item_type: "trip" | "wishlist" | "checklist";
          item_id: string;
          permission?: "view" | "edit";
        };
        Update: {
          permission?: "view" | "edit";
        };
      };
    };
  };
}

// 편의 타입
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Trip = Database["public"]["Tables"]["trips"]["Row"];
export type TripSchedule = Database["public"]["Tables"]["trip_schedules"]["Row"];
export type Wishlist = Database["public"]["Tables"]["wishlists"]["Row"];
export type WishlistItem = Database["public"]["Tables"]["wishlist_items"]["Row"];
export type Checklist = Database["public"]["Tables"]["checklists"]["Row"];
export type ChecklistItem = Database["public"]["Tables"]["checklist_items"]["Row"];
export type Friendship = Database["public"]["Tables"]["friendships"]["Row"];
export type SharedItem = Database["public"]["Tables"]["shared_items"]["Row"];
