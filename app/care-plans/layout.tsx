// app/care-plans/layout.tsx
// Scopes the Instrument Serif accent font to the care-plans route, exactly as
// app/pro/layout.tsx does. Uses the .font-serif-accent utility in globals.css.

import { Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export default function CarePlansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={instrumentSerif.variable}>{children}</div>;
}
