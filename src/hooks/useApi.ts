"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export function useApi() {
  const router = useRouter();

  useEffect(() => {
    const id = api.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err.response?.status === 401) {
          router.replace("/login");
        }
        return Promise.reject(err);
      },
    );

    return () => api.interceptors.response.eject(id);
  }, [router]);

  return api;
}
