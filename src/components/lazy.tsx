"use client";

import dynamic from "next/dynamic";

/** Heavy, mouse-driven parts. They load after the page and never on the server. */
export const CursorCat = dynamic(() => import("./CursorCat"), { ssr: false });
export const ProjectWheel = dynamic(() => import("./ProjectWheel"), { ssr: false });
