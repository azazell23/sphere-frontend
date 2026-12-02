export type User = {
  user_id: number;
  email: string;
  username: string;
  is_active: boolean;
  created_at: string;
  edited_at: string;
  friendship_status: "friends" | "pending_sent" | "none";
};

export type Chat = {
  name: string;
  last_msg: string;
  last_activity: string;
  unread: number;
};
