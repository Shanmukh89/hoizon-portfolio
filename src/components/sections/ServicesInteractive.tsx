import React from "react";
import Link from "next/link";

export function ServicesInteractive() {
  return (
    <section
      className="section bg-band bg-bleed"
      id="services"
      aria-labelledby="services-h"
    >
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <h2 id="services-h">What we do.</h2>
          </div>
          <Link className="link" href="/services">
            View all services
          </Link>
        </div>

        <div className="grid">
          {/* Card 1: Websites — landing page in browser frame + phone view beside it */}
          <article className="card card--row card--open span-6">
            <h3>Websites</h3>
            <p>Clear sites that turn visitors into customers.</p>
            <div
              className="panel"
              data-fx="painterly-landscape"
              data-fx-params='{"drift":0}'
              data-fx-seed="2026"
            >
              <div className="stage stage--fade-b">
                <div className="svc-mock svc-web">
                  <div className="ui ui-panel svc-web__browser">
                    <div className="svc-web__bar" aria-hidden="true">
                      <span className="svc-web__dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="svc-web__url">northline.example</span>
                    </div>
                    <div className="svc-web__page">
                      <div className="svc-web__nav">
                        <span className="svc-web__brand">Northline</span>
                        <span className="svc-web__nav-links">
                          <i />
                          <i />
                          <i />
                        </span>
                      </div>
                      <div className="svc-web__hero">
                        <span className="svc-web__badge">New release</span>
                        <div className="svc-web__h1">Fast storefronts built to convert.</div>
                        <div className="svc-web__sub" />
                        <span className="svc-web__cta">Book a demo</span>
                      </div>
                      <div className="svc-web__cards">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  </div>

                  <div className="ui ui-panel svc-web__phone" aria-hidden="true">
                    <div className="svc-web__notch" />
                    <div className="svc-web__phone-screen">
                      <span className="svc-web__badge">Mobile</span>
                      <div className="svc-web__phone-title">Fast storefronts</div>
                      <div className="svc-web__phone-line" />
                      <div className="svc-web__phone-line is-short" />
                      <span className="svc-web__phone-btn">Order now</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: Support chatbots — site chat widget answering customer with typing indicator */}
          <article className="card card--row card--open span-6">
            <h3>Support chatbots</h3>
            <p>Answers your customers&apos; questions, any time.</p>
            <div
              className="panel"
              data-fx="silk-folds"
              data-fx-params='{"drift":0}'
              data-fx-seed="2026"
            >
              <div className="stage stage--fade-b">
                <div
                  className="at-rise fit"
                  style={
                    {
                      "--fit-max": "400px",
                      "--ax": "max(24px, 50% - 200px)",
                      "--ay": "12px",
                      "--ay-sm": "16px",
                    } as React.CSSProperties
                  }
                  data-ui-loop=""
                >
                  <div className="ui ui-panel ui-chat" data-ui="chat">
                    <div className="ui-head">
                      <span className="ui-agent" aria-hidden="true" />
                      <div className="ui-title">Store Assistant</div>
                      <span className="ui-chat__online">Online</span>
                      <span className="ui-spacer" />
                    </div>
                    <div className="ui-chat__body">
                      <div className="ui-chat__day">Today</div>
                      <div className="ui-msg ui-msg--me" data-chat-q="">
                        <span className="ui-msg__text">
                          Do you ship express orders on weekends?
                        </span>
                      </div>
                      <div className="ui-msg ui-msg--bot" data-chat-a="">
                        <span className="ui-agent ui-msg__av" aria-hidden="true" />
                        <span className="ui-msg__col">
                          <span className="ui-chat__typing" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="ui-chat__answer">
                            Yes — orders placed before 2 PM dispatch same day with{" "}
                            <b>live tracking</b>.
                          </span>
                          <span className="ui-chat__srcs">
                            <span className="ui-chat__src">
                              <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M4 2.5h5l3 3v8H4z" />
                                <path d="M9 2.5v3h3" />
                              </svg>
                              shipping-policy.md
                            </span>
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="ui-chat__input">
                      <span className="ui-chat__ph">Write a message</span>
                      <span className="ui-chat__send" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="14" height="14">
                          <path
                            d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 3: Inbox assistants — email list with category labels + one drafted reply */}
          <article className="card card--row card--open span-6">
            <h3>Inbox assistants</h3>
            <p>Sorts your emails and drafts the replies.</p>
            <div
              className="panel"
              data-fx="grain-gradient"
              data-fx-params='{"speed":0}'
              data-fx-seed="2026"
            >
              <div className="stage stage--fade-b">
                <div className="svc-mock svc-inbox">
                  <div className="ui ui-panel svc-inbox__panel">
                    <div className="ui-head">
                      <div className="ui-title">Inbox Triage</div>
                      <span className="ui-spacer" />
                      <span className="svc-inbox__pill">3 sorted</span>
                    </div>

                    <ul className="svc-inbox__list">
                      <li className="svc-inbox__row is-active">
                        <span className="svc-inbox__tag is-support">Support</span>
                        <span className="svc-inbox__subj">Order #402 delivery window</span>
                        <span className="svc-inbox__time">2m</span>
                      </li>
                      <li className="svc-inbox__row">
                        <span className="svc-inbox__tag is-billing">Billing</span>
                        <span className="svc-inbox__subj">Monthly invoice request</span>
                        <span className="svc-inbox__time">9m</span>
                      </li>
                      <li className="svc-inbox__row">
                        <span className="svc-inbox__tag is-lead">Lead</span>
                        <span className="svc-inbox__subj">Custom storefront inquiry</span>
                        <span className="svc-inbox__time">18m</span>
                      </li>
                    </ul>

                    <div className="svc-inbox__draft">
                      <div className="svc-inbox__draft-head">
                        <span>Drafted reply</span>
                        <span className="svc-inbox__status">Ready</span>
                      </div>
                      <p className="svc-inbox__draft-text">
                        Hi team, Order #402 is scheduled for tomorrow between 10 AM and 1 PM.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 4: Connected apps — one new order flowing into Sheets, Gmail and a CRM */}
          <article className="card card--row card--open span-6">
            <h3>Connected apps</h3>
            <p>Your tools share data, so nobody retypes.</p>
            <div
              className="panel"
              data-fx="fluted-glass"
              data-fx-params='{"drift":0}'
              data-fx-seed="2026"
            >
              <div className="stage stage--fade-b">
                <div className="svc-mock svc-flow">
                  <div className="ui ui-panel svc-flow__panel">
                    <div className="svc-flow__source">
                      <span className="svc-flow__pulse" aria-hidden="true" />
                      <div>
                        <div className="svc-flow__kicker">New Order</div>
                        <div className="svc-flow__order">#1048 &middot; 2 items &middot; Paid</div>
                      </div>
                    </div>

                    <div className="svc-flow__tracks" aria-hidden="true">
                      <span className="svc-flow__line"><i /></span>
                      <span className="svc-flow__line is-d1"><i /></span>
                      <span className="svc-flow__line is-d2"><i /></span>
                    </div>

                    <ul className="svc-flow__targets">
                      <li>
                        <span className="ui-logo ui-logo--sm">
                          <img src="/assets/icons/google-sheets.svg" alt="" width={18} height={18} loading="lazy" />
                        </span>
                        <div>
                          <div className="svc-flow__name">Sheets</div>
                          <div className="svc-flow__sub">Row appended</div>
                        </div>
                        <span className="svc-flow__done">Synced</span>
                      </li>
                      <li>
                        <span className="ui-logo ui-logo--sm">
                          <img src="/assets/icons/gmail.svg" alt="" width={18} height={18} loading="lazy" />
                        </span>
                        <div>
                          <div className="svc-flow__name">Gmail</div>
                          <div className="svc-flow__sub">Receipt sent</div>
                        </div>
                        <span className="svc-flow__done">Sent</span>
                      </li>
                      <li>
                        <span className="ui-logo ui-logo--sm">
                          <img src="/assets/icons/hubspot.svg" alt="" width={18} height={18} loading="lazy" />
                        </span>
                        <div>
                          <div className="svc-flow__name">CRM</div>
                          <div className="svc-flow__sub">Deal updated</div>
                        </div>
                        <span className="svc-flow__done">Logged</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
