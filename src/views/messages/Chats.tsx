"use client";

import Button from "@/components/ui/Button";
import ProfilePicture from "@/components/ui/ProfilePicture";
import Search from "@/components/ui/Search";
import { useApi } from "@/hooks/useApi";
import { Chat } from "@/types/types";
import { cn } from "@/utils/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoCreateOutline, IoPencilOutline } from "react-icons/io5";

export default function Chats() {
  const pathname = usePathname();
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  const api = useApi();

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await api.get("/chats");
        setChats(response.data);
      } catch (error) {
        console.error("Error fetching chats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="flex flex-col flex-1 bg-white gap-1 relative">
      <header className="p-3 px-5 flex justify-between items-center">
        <span className="font-bold text-xl">Chats</span>
        <div className="bg-primary rounded-full p-2 ">
          <IoCreateOutline
            size={18}
            className="text-white text-2xl [&_path]:stroke-[48]"
          />
        </div>
      </header>
      <div className="px-2">
        <Search placeholder="Search messages" />
      </div>

      <div className="flex text-[0.6rem] p-2 gap-2 border-b border-secondary-dark">
        <Button text="All" />
        <Button text="Unread" color="SECONDARY" />
      </div>
      <main className="flex flex-col p-2 gap-1">
        {chats ? (
          chats.map(({ name, last_msg, last_activity, unread }, index) => (
            <Link
              key={index}
              className={cn(
                "flex gap-2 items-center text-xs p-3 py-2 rounded-xl",
                unread ? "bg-secondary" : "bg-white",
                "hover:bg-secondary-dark transition-all",
              )}
              href={""}
            >
              <ProfilePicture src={"/images/pfp.jpg"} />
              <div className="flex flex-col">
                <span className=" text-[0.77rem] font-semibold">{name}</span>
                <span className="line-clamp-1 text-2xs">{last_msg}</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-2xs">
                <span>{last_activity}</span>
                <span className="bg-primary rounded-full text-white p-1 px-2">
                  {unread}
                </span>
              </div>
            </Link>
          ))
        ) : (
          <div>No chats available</div>
        )}
      </main>
      <Link
        href={pathname + "/create"}
        className="fixed right-3 bottom-15 bg-primary-dark rounded-full p-3 shadow-lg z-50"
      >
        <IoPencilOutline className="text-white" size={18} />
      </Link>
    </div>
  );
}
