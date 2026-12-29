import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import type { ReactNode } from "react";
import s from "./blog.module.css";

export default function BlogLayout({children}:{children:ReactNode}) {
  return <><Header/><main className={s.page}>{children}</main><Footer/></>;
}
