"use client";

import { useEffect, useState } from "react";

type BgLoadStatus = "idle" | "loading" | "loaded" | "error";
type SettledBgLoadStatus = Exclude<BgLoadStatus, "loading">;

export function useBgImageLoader(imageUrl: string): BgLoadStatus {
  const [state, setState] = useState<{ imageUrl: string; status: SettledBgLoadStatus }>({
    imageUrl: "",
    status: "idle",
  });

  useEffect(() => {
    let isCancelled = false;
    const img = new Image();

    img.onload = () => {
      if (!isCancelled) {
        setState({ imageUrl, status: "loaded" });
      }
    };
    img.onerror = () => {
      if (!isCancelled) {
        setState({ imageUrl, status: "error" });
      }
    };
    img.src = imageUrl;

    return () => {
      isCancelled = true;
      img.onload = null;
      img.onerror = null;
    };
  }, [imageUrl]);

  if (state.imageUrl !== imageUrl) {
    return "loading";
  }

  return state.status;
}
