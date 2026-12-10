"use client";

import { useCallback, useEffect, useState } from "react";
import { getCalApi } from "@calcom/embed-react";

export const CAL_LINK = "sanmukkh/30min";
const CAL_URL = `https://cal.com/${CAL_LINK}`;
const BRAND_ORANGE = "#ff6a2b";

export function CalBookingButton({ className = "btn btn--primary" }: { className?: string }) {
  const [calReady, setCalReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    getCalApi({ namespace: "30min" })
      .then((cal) => {
        cal("ui", {
          theme: "dark",
          styles: { branding: { brandColor: BRAND_ORANGE } },
        });
        if (mounted) setCalReady(true);
      })
      .catch(() => {
        if (mounted) setCalReady(false);
      });
    return () => { mounted = false; };
  }, []);

  const openBooking = useCallback(async () => {
    try {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { theme: "dark", styles: { branding: { brandColor: BRAND_ORANGE } } });
      cal("modal", { calLink: CAL_LINK });
    } catch {
      window.open(CAL_URL, "_blank", "noopener,noreferrer");
    }
  }, []);

  return (
    <button className={className} type="button" onClick={openBooking} aria-busy={!calReady}>
      Book a call
    </button>
  );
}
