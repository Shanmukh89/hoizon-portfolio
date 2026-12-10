import React from "react";
import Link from "next/link";

const WORKSPACE_ROWS = [
  {
    code: "GH",
    tone: "1",
    who: "Gelafehaus",
    sub: "QR table menu · live kitchen queue",
    status: "Live",
    kind: "data-open",
    age: "Active",
  },
  {
    code: "WS",
    tone: "2",
    who: "WebsiteSupportBot",
    sub: "Docs Q&A · product guide helper",
    status: "Live",
    kind: "data-open",
    age: "Active",
  },
  {
    code: "FP",
    tone: "4",
    who: "Portfolio",
    sub: "Editorial site · case study archive",
    status: "Shipped",
    kind: "data-done",
    age: "Done",
  },
  {
    code: "CM",
    tone: "3",
    who: "Clinic Intake Desk",
    sub: "Patient form sort · slot routing",
    status: "Active",
    kind: "data-work",
    age: "Daily",
  },
  {
    code: "IN",
    tone: "5",
    who: "Support Triage",
    sub: "Gmail drafts · team Slack alert",
    status: "Active",
    kind: "data-work",
    age: "Daily",
  },
  {
    code: "LS",
    tone: "1",
    who: "Lead Sync",
    sub: "Web inquiries -> HubSpot & Sheets",
    status: "Synced",
    kind: "data-done",
    age: "Auto",
  },
  {
    code: "DK",
    tone: "2",
    who: "Docs Finder",
    sub: "Policy & onboarding search index",
    status: "Ready",
    kind: "data-done",
    age: "Auto",
  },
];

export function WorkspaceShowcase() {
  return (
    <section className="section" id="workspace" aria-labelledby="workspace-h">
      <div className="wrap">
        <div
          className="grid"
          style={{ marginBottom: "var(--head-gap)", alignItems: "start" }}
        >
          <h2 id="workspace-h" className="span-5">
            Custom software and AI assistants in one view
          </h2>
          <div className="span-6 start-7" style={{ display: "grid", gap: "var(--s-4)" }}>
            <p className="t-lead">
              Incoming inquiries route to your team inbox, support chatbots check approved
              business docs, and orders or leads sync automatically without manual typing.
            </p>
            <div>
              <Link className="link" href="/work">
                Explore shipped systems
              </Link>
            </div>
          </div>
        </div>

        <div
          className="ui app fill"
          role="img"
          aria-label="Hoizon operations window showing active systems beside an interactive WebsiteSupportBot conversation"
          data-ui-pause-host=""
        >
          <div className="app__pane app__pane--list">
            <div
              className="ui ui-panel ui-win"
              data-ui="window"
              data-open="Live"
              data-work="Active"
              data-done="Synced"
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
                  Hoizon <i>/</i> <b>Systems</b>
                </span>
                <span className="ui-spacer" />
                <span className="ui-win__search" aria-hidden="true">
                  <svg className="ui-icon" viewBox="0 0 16 16">
                    <circle cx="7" cy="7" r="4.5" />
                    <path d="m10.5 10.5 3 3" />
                  </svg>
                  <span className="ui-win__ph">Filter</span>
                  <span className="ui-kbd">/</span>
                </span>
              </div>

              <div className="ui-win__body">
                <nav className="ui-win__side" aria-hidden="true">
                  <span className="ui-win__nav is-on">All<em>7</em></span>
                  <span className="ui-win__nav">Bots<em>2</em></span>
                  <span className="ui-win__nav">Web<em>3</em></span>
                  <span className="ui-win__nav">Syncs<em>2</em></span>
                  <span className="ui-win__label">Tools</span>
                  <span className="ui-win__nav"><span className="ui-win__hash">#</span>Docs</span>
                  <span className="ui-win__nav"><span className="ui-win__hash">#</span>Queues</span>
                </nav>

                <div className="ui-win__main">
                  <div className="ui-win__cols" aria-hidden="true">
                    <span>System</span>
                    <span>Scope</span>
                    <span>State</span>
                    <span>Run</span>
                  </div>
                  <ul className="ui-win__rows">
                    {WORKSPACE_ROWS.map((row) => (
                      <li className="ui-win__row" key={row.who} data-row="">
                        <span className="ui-avatar" data-tone={row.tone}>
                          {row.code}
                        </span>
                        <span className="ui-win__who">{row.who}</span>
                        <span className="ui-win__sub">{row.sub}</span>
                        <span
                          className={`ui-win__st${row.kind === "data-done" ? " is-done" : ""}`}
                          data-st=""
                        >
                          {row.status}
                        </span>
                        <span className="ui-win__age">{row.age}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="app__pane app__pane--open" data-ui-loop="">
            <div className="ui ui-panel ui-chat" data-ui="chat">
              <div className="ui-head">
                <span className="ui-agent" aria-hidden="true" />
                <div className="ui-title">WebsiteSupportBot</div>
                <span className="ui-chat__online">Online</span>
                <span className="ui-spacer" />
              </div>

              <div className="ui-chat__body">
                <div className="ui-chat__day">Today</div>
                <div className="ui-msg ui-msg--me" data-chat-q="">
                  <span className="ui-msg__text">
                    Can your software work with the tools we already use?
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
                      Yes. We connect directly to <b>Gmail, Notion, Shopify, and HubSpot</b> so
                      your existing data stays in place.
                    </span>
                    <span className="ui-chat__srcs">
                      <span className="ui-chat__src">
                        <img
                          className="ui-brand"
                          src="/assets/icons/notion.svg"
                          alt=""
                          width={16}
                          height={16}
                          loading="lazy"
                          style={{ filter: "invert(1) brightness(1.4)" }}
                        />
                        integrations.md
                      </span>
                      <span className="ui-chat__src">
                        <img
                          className="ui-brand"
                          src="/assets/icons/gmail.svg"
                          alt=""
                          width={16}
                          height={16}
                          loading="lazy"
                        />
                        inbox-routing
                      </span>
                    </span>
                  </span>
                </div>
              </div>

              <div className="ui-chat__input">
                <span className="ui-chat__ph">Write a question</span>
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
    </section>
  );
}
