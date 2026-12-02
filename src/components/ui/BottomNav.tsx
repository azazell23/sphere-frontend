import { useAuth } from "@/providers/AuthProvider";
import { cn } from "@/utils/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconType } from "react-icons";
import {
  IoBookmark,
  IoBookmarkOutline,
  IoChatbox,
  IoChatboxOutline,
  IoCompass,
  IoCompassOutline,
  IoHome,
  IoHomeOutline,
  IoPerson,
  IoPersonOutline,
} from "react-icons/io5";

type Navigations = {
  name: string;
  Icon: IconType;
  ClickedIcon: IconType;
  link: string;
}[];

export default function BottomNav() {
  const navigations: Navigations = [
    {
      name: "home",
      Icon: IoHomeOutline,
      ClickedIcon: IoHome,
      link: "/",
    },
    {
      name: "explore",
      Icon: IoCompassOutline,
      ClickedIcon: IoCompass,
      link: "/explore",
    },
    {
      name: "bookmarks",
      Icon: IoBookmarkOutline,
      ClickedIcon: IoBookmark,
      link: "",
    },
    {
      name: "chats",
      Icon: IoChatboxOutline,
      ClickedIcon: IoChatbox,
      link: "/chats",
    },
    {
      name: "profile",
      Icon: IoPersonOutline,
      ClickedIcon: IoPerson,
      link: "",
    },
  ];
  const pathname = usePathname();

  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) return null;

  return (
    <div className="sticky bottom-0 z-100 flex justify-around bg-white border-t border-line text-xs md:hidden mt-auto">
      {navigations.map(({ name, Icon, ClickedIcon, link }, index) => {
        const isActive = pathname === link;
        const ActiveIcon = isActive ? ClickedIcon : Icon;
        return (
          <Link
            className={cn(
              "capitalize flex flex-col items-center p-2 gap-1",
              isActive && "text-primary",
            )}
            key={index}
            href={link}
          >
            <ActiveIcon size={18} />
            <span className="text-[0.6rem]">{name}</span>
          </Link>
        );
      })}
    </div>
  );
}
