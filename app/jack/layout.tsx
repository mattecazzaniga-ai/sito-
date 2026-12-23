import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./jack.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Jack -- 3D Creator" },
};

export default function JackLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`jack-page ${kanit.variable}`} style={{ overflowX: "clip" }}>
      {children}
    </div>
  );
}
