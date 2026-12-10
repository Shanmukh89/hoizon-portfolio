"use client";

import { useCallback, useState } from "react";

export const CAL_LINK = "sanmukkh/30min";
const CAL_URL = `https://cal.com/${CAL_LINK}`;
const BRAND_ORANGE = "#ff6a2b";

export function CalBookingButton({ className = "btn btn--primary" }: { className?: string }) {
  const [opening, setOpening] = useState(false);

  const openBooking = useCallback(async () => {
    setOpening(true);
    try {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { theme: "dark", styles: { branding: { brandColor: BRAND_ORANGE } } });
      cal("modal", { calLink: CAL_LINK });
    } catch {
      window.open(CAL_URL, "_blank", "noopener,noreferrer");
    } finally {
      setOpening(false);
    }
  }, []);

  return (
    <button className={className} type="button" onClick={openBooking} aria-busy={opening}>
      Book a call
    </button>
  );
}
