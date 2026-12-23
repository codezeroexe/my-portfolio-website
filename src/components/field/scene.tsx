"use client";

import { useEffect } from "react";
import { dim, show, type View } from "./client";

/** what the field shows while this page is open */
export function Scene(view: View) {
  const key = JSON.stringify(view);
  useEffect(() => {
    dim(false);
    show(JSON.parse(key));
  }, [key]);
  return null;
}
