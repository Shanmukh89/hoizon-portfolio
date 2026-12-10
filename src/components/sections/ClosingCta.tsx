import { ContactFaq } from "@/components/sections/ContactFaq";
import { CalBookingButton } from "@/components/sections/CalBookingButton";
import { siteConfig } from "@/content/site";

export function ClosingCta() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact-wrap">
        <div className="contact-booking">
          <h2 id="contact-h">Bring us your software problem.</h2>
          <p>Book a 30-minute call and tell us what&apos;s slowing you down.</p>
          <CalBookingButton />
          <a className="contact-email" href={`mailto:${siteConfig.email}`}>
            Or email {siteConfig.email}
          </a>
        </div>

        <section className="contact-faq" aria-labelledby="faq">
          <h2 id="faq">Common questions</h2>
          <ContactFaq />
        </section>
      </div>
    </section>
  );
}
