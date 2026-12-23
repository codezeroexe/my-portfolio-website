"use client";

import { useEffect } from "react";
import { show, type View } from "./client";

/** what the field shows while this page is open */
export function Scene(view: View) {
  const key = JSON.stringify(view);
  useEffect(() => show(JSON.parse(key)), [key]);
  return null;
}
