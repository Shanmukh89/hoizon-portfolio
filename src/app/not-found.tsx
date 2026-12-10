import React from "react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/LogoMark";

export default function NotFound() {
  return (
    <section className="section" aria-labelledby="notfound-h">
      <div className="wrap">
        <div className="section-head" style={{ marginTop: "var(--s-6)" }}>
          <LogoMark size={48} />
          <p className="t-label mono muted" style={{ marginTop: "var(--s-4)" }}>
            404 &middot; PAGE NOT FOUND
          </p>
          <h1 id="notfound-h">This page is beyond the horizon.</h1>
          <p className="t-lead muted">
            The route you requested does not exist or may have moved.
          </p>
          <div style={{ marginTop: "var(--s-4)" }}>
            <Button href="/" variant="primary" arrow>
              Return home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
