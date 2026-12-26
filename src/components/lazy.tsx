"use client";

import dynamic from "next/dynamic";

/** Heavy, mouse-driven part. It loads after the page and never on the server. */
export const CursorCat = dynamic(() => import("./CursorCat"), { ssr: false });
