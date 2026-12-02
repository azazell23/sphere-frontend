"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/providers/AuthProvider";
import Button from "@/components/ui/Button";
import { User } from "@/types/types";

export default function Explore() {
  const api = useApi();
  const { loading: authLoading } = useAuth();

  const [newUsers, setNewUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return; // wait until the token is set

    (async () => {
      try {
        const res = await api.get("/users?page=1&limit=5");
        setNewUsers(res.data.users);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [api, authLoading]);

  const handleAddFriend = async (userId: number) => {
    try {
      await api.post(`/friends/${userId}`);
      setNewUsers((prev) =>
        prev.map((user) =>
          user.user_id === userId
            ? { ...user, friendship_status: "pending_sent" }
            : user,
        ),
      );
    } catch (err) {
      if (axios.isAxiosError(err)) {
        alert(err.response?.data?.message ?? "Couldn't add friend");
      }
    }
  };

  if (authLoading || loading)
    return <p className="p-5 text-sm text-gray-500">Loading…</p>;

  return (
    <div className="flex flex-col gap-3 p-5">
      {newUsers.map((user) => (
        <div
          key={user.user_id}
          className="flex items-center justify-between text-sm"
        >
          <span className="text-sm font-medium">{user.username}</span>
          {user.friendship_status === "none" ? (
            <Button text="Add" onClick={() => handleAddFriend(user.user_id)} />
          ) : user.friendship_status === "pending_sent" ? (
            <span>Request sent</span>
          ) : (
            <span>Already friends</span>
          )}
        </div>
      ))}
    </div>
  );
}
