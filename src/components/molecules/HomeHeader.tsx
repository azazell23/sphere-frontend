import React, { useState } from "react";
import Card from "../ui/Card";
import { IoOptions } from "react-icons/io5";
import Link from "next/link";
import Button from "../ui/Button";
import { cn } from "@/utils/utils";

export default function HomeHeader() {
  const [fyp, setFyp] = useState(true);
  const [following, setFollowing] = useState(false);
  return (
    <Card className="p-0 shadow-md">
      <div className="flex px-5 py-3 font-bold text-lg justify-between">
        <span>Home</span>
        <IoOptions size={20} />
      </div>
      <div className="grid grid-cols-2 text-sm">
        <Link
          href={""}
          className={cn(
            "p-3 font-medium text-center",
            fyp &&
              "rounded-none rounded-bl-xl border-b-2 border-primary text-primary",
          )}
          onClick={() => {
            if (fyp) return null;
            else {
              setFyp(!fyp);
              setFollowing(!following);
            }
          }}
        >
          For you
        </Link>
        <Link
          href={""}
          className={cn(
            "p-3 font-medium text-center",
            following &&
              "rounded-none rounded-br-xl border-b-2 border-primary text-primary",
          )}
          onClick={() => {
            if (following) return null;
            else {
              setFyp(!fyp);
              setFollowing(!following);
            }
          }}
        >
          Following
        </Link>
      </div>
    </Card>
  );
}
