import React from "react";

interface ProjectVisualProps {
  variant: "gelafehaus" | "portfolio" | "websitesupportbot";
  className?: string;
}

export function ProjectVisual({ variant, className = "" }: ProjectVisualProps) {
  return (
    <div
      className={`panel ${className}`.trim()}
      style={{ background: "var(--ground-bg, #d9ccb7)" }}
      role="img"
      aria-label={
        variant === "gelafehaus"
          ? "Gelafehaus live QR ordering and kitchen queue interface"
          : variant === "portfolio"
            ? "Portfolio build and deployment status pipeline"
            : "WebsiteSupportBot customer question and cited answer interface"
      }
    >
      <div className="stage stage--fade-br">
        {variant === "gelafehaus" && (
          <div
            className="at-corner"
            style={{ "--ax": "24px", "--ay": "24px" } as React.CSSProperties}
          >
            <div
              className="ui ui-panel ui-win"
              data-ui="window"
              data-open="Kitchen"
              data-work="Plating"
              data-done="Served"
              style={{ width: "560px" }}
            >
              <div className="ui-win__bar">
                <span className="ui-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ui-win__crumb">
                  <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 2 2.5 5 8 8l5.5-3L8 2Zm-5.5 6L8 11l5.5-3M2.5 11L8 14l5.5-3" />
                  </svg>
                  Gelafehaus <i>/</i> <b>Kitchen Queue</b>
                </span>
                <span className="ui-spacer" />
              </div>
              <div className="ui-win__body">
                <nav className="ui-win__side" aria-hidden="true">
                  <span className="ui-win__nav is-on">Kitchen<em>4</em></span>
                  <span className="ui-win__nav">Ready<em>2</em></span>
                  <span className="ui-win__nav">Served</span>
                  <span className="ui-win__label">Stations</span>
                  <span className="ui-win__nav"><span className="ui-win__hash">#</span>Counter</span>
                  <span className="ui-win__nav"><span className="ui-win__hash">#</span>Pastry</span>
                </nav>
                <div className="ui-win__main">
                  <div className="ui-win__cols" aria-hidden="true">
                    <span>Table</span>
                    <span>Order</span>
                    <span>Status</span>
                    <span>Wait</span>
                  </div>
                  <ul className="ui-win__rows">
                    <li className="ui-win__row" data-row>
                      <span className="ui-avatar" data-tone="1">T4</span>
                      <span className="ui-win__who">Table 04</span>
                      <span className="ui-win__sub">Truffle Royale · Loaded Fries</span>
                      <span className="ui-win__st" data-st>Kitchen</span>
                      <span className="ui-win__age">1m</span>
                    </li>
                    <li className="ui-win__row" data-row>
                      <span className="ui-avatar" data-tone="3">T7</span>
                      <span className="ui-win__who">Table 07</span>
                      <span className="ui-win__sub">BBQ Beast x2</span>
                      <span className="ui-win__st" data-st>Kitchen</span>
                      <span className="ui-win__age">3m</span>
                    </li>
                    <li className="ui-win__row" data-row>
                      <span className="ui-avatar" data-tone="4">T2</span>
                      <span className="ui-win__who">Table 02</span>
                      <span className="ui-win__sub">Nashville Hot · Craft Cola</span>
                      <span className="ui-win__st is-done" data-st>Served</span>
                      <span className="ui-win__age">6m</span>
                    </li>
                    <li className="ui-win__row" data-row>
                      <span className="ui-avatar" data-tone="2">T9</span>
                      <span className="ui-win__who">Table 09</span>
                      <span className="ui-win__sub">Onion Rings · Classic Shake</span>
                      <span className="ui-win__st is-done" data-st>Served</span>
                      <span className="ui-win__age">9m</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === "websitesupportbot" && (
          <div
            className="at-rise fit"
            style={
              {
                "--fit-max": "400px",
                "--ax": "max(24px, 50% - 200px)",
                "--ay": "36px",
                "--ay-sm": "16px",
              } as React.CSSProperties
            }
          >
            <div className="ui ui-panel ui-chat" data-ui="chat">
              <div className="ui-head">
                <span className="ui-agent" aria-hidden="true" />
                <div className="ui-title">WebsiteSupportBot</div>
                <span className="ui-chat__online">Online</span>
                <span className="ui-spacer" />
              </div>
              <div className="ui-chat__body">
                <div className="ui-chat__day">Today</div>
                <div className="ui-msg ui-msg--me" data-chat-q>
                  <span className="ui-msg__text">
                    Does this work with our Shopify product catalog?
                  </span>
                </div>
                <div className="ui-msg ui-msg--bot" data-chat-a>
                  <span className="ui-agent ui-msg__av" aria-hidden="true" />
                  <span className="ui-msg__col">
                    <span className="ui-chat__answer">
                      Yes. Replies read straight from your <b>approved docs</b> and live catalog pages.
                    </span>
                    <span className="ui-chat__srcs">
                      <span className="ui-chat__src">
                        <img src="/assets/icons/shopify.svg" className="ui-brand" alt="" width={16} height={16} loading="lazy" />
                        Catalog feed
                      </span>
                      <span className="ui-chat__src">
                        <img src="/assets/icons/md.svg" className="ui-icon" alt="" width={16} height={16} loading="lazy" />
                        faq-guide.md
                      </span>
                    </span>
                  </span>
                </div>
              </div>
              <div className="ui-chat__input">
                <span className="ui-chat__ph">Ask a product question</span>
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
        )}

        {variant === "portfolio" && (
          <div
            className="at-corner"
            style={{ "--ax": "24px", "--ay": "24px" } as React.CSSProperties}
          >
            <div className="ui ui-panel ui-pipe" data-ui="pipeline-board">
              <div className="ui-pipe__head">
                <svg className="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="4.5" cy="3.5" r="1.5" />
                  <circle cx="4.5" cy="12.5" r="1.5" />
                  <circle cx="11.5" cy="5" r="1.5" />
                  <path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" />
                </svg>
                <span className="ui-pipe__repo">hoizon/founder-site</span>
                <i className="ui-pipe__slash">/</i>
                <code className="ui-pipe__ref">main</code>
                <span className="ui-pipe__run">#042</span>
                <span className="ui-spacer" />
                <span className="ui-chip ui-chip--ink ui-pipe__chip is-done" data-pipe-chip>
                  Live
                </span>
              </div>
              <div className="ui-pipe__commit">
                <span className="ui-avatar" data-tone="4">SH</span>
                <span className="ui-pipe__msg">Publish shipped case index</span>
                <code className="ui-pipe__sha">7b2e4a9</code>
              </div>
              <ol className="ui-pipe__steps">
                <li className="ui-pipe__step is-done" data-step="checkout">
                  <span className="ui-pipe__ico">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                    </svg>
                  </span>
                  <span className="ui-pipe__name">
                    <span className="ui-pipe__tool" aria-hidden="true">
                      <img src="/assets/icons/github.svg" alt="" width={14} height={14} loading="lazy" />
                    </span>
                    <span className="ui-pipe__nm">Source</span>
                  </span>
                  <code className="ui-pipe__cmd">git pull origin</code>
                  <span className="ui-pipe__time">3s</span>
                </li>
                <li className="ui-pipe__step is-done" data-step="install">
                  <span className="ui-pipe__ico">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                    </svg>
                  </span>
                  <span className="ui-pipe__name">
                    <span className="ui-pipe__tool" aria-hidden="true">
                      <img src="/assets/icons/nextjs.svg" alt="" width={14} height={14} loading="lazy" />
                    </span>
                    <span className="ui-pipe__nm">Build</span>
                  </span>
                  <code className="ui-pipe__cmd">next build</code>
                  <span className="ui-pipe__time">19s</span>
                </li>
                <li className="ui-pipe__step is-done" data-step="test">
                  <span className="ui-pipe__ico">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                    </svg>
                  </span>
                  <span className="ui-pipe__name">
                    <span className="ui-pipe__tool" aria-hidden="true">
                      <img src="/assets/icons/typescript.svg" alt="" width={14} height={14} loading="lazy" />
                    </span>
                    <span className="ui-pipe__nm">Types</span>
                  </span>
                  <code className="ui-pipe__cmd">tsc --noEmit</code>
                  <span className="ui-pipe__time">6s</span>
                </li>
                <li className="ui-pipe__step is-done" data-step="deploy">
                  <span className="ui-pipe__ico">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                    </svg>
                  </span>
                  <span className="ui-pipe__name">
                    <span className="ui-pipe__tool" aria-hidden="true">
                      <img src="/assets/icons/vercel.svg" alt="" width={14} height={14} loading="lazy" />
                    </span>
                    <span className="ui-pipe__nm">Deploy</span>
                  </span>
                  <code className="ui-pipe__cmd">edge live</code>
                  <span className="ui-pipe__time">11s</span>
                </li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
