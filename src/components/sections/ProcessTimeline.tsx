import { siteConfig } from "@/content/site";

function NotesVisual() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Workflow notes with a delayed handoff circled">
      <rect width="400" height="300" fill="#141211" />
      <rect x="32" y="28" width="336" height="244" rx="12" fill="#191817" stroke="#34312f" />
      <text x="54" y="64" fill="#e7e2dc" fontSize="15" fontWeight="500">Team notes</text>
      <path d="M54 82h102" stroke="#59534e" strokeWidth="2" strokeLinecap="round" />
      <path d="M55 119c31-4 61-2 99-5M55 145c48-3 93 0 151-4M55 171c34-4 63-1 100-5" fill="none" stroke="#a8a29c" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
      <text x="58" y="218" fill="#e7e2dc" fontSize="17" fontFamily="cursive" transform="rotate(-2 58 218)">Delay: 3 days</text>
      <ellipse cx="122" cy="211" rx="82" ry="20" fill="none" stroke="#ff6a2b" strokeWidth="3" transform="rotate(-3 122 211)" />
      <path d="M241 121h88M241 147h72M241 173h84" stroke="#59534e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PlanVisual() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="A short project checklist">
      <rect width="400" height="300" fill="#141211" />
      <rect x="32" y="28" width="336" height="244" rx="12" fill="#191817" stroke="#34312f" />
      <text x="56" y="64" fill="#e7e2dc" fontSize="15" fontWeight="500">First release</text>
      <path d="M56 82h112" stroke="#59534e" strokeWidth="2" strokeLinecap="round" />
      <g fill="none" stroke="#716a64" strokeWidth="1.5">
        <rect x="58" y="110" width="20" height="20" rx="4" />
        <rect x="58" y="158" width="20" height="20" rx="4" />
        <rect x="58" y="206" width="20" height="20" rx="4" />
      </g>
      <path d="m63 119 5 5 8-10" fill="none" stroke="#d8d1c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m63 167 5 5 8-10" fill="none" stroke="#d8d1c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m63 215 5 5 8-10" fill="none" stroke="#ff6a2b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="94" y="125" fill="#c4beb7" fontSize="14">Pick the first task</text>
      <text x="94" y="173" fill="#c4beb7" fontSize="14">Map the handoffs</text>
      <text x="94" y="221" fill="#e7e2dc" fontSize="14">Set a launch date</text>
      <path d="M267 118h72M267 166h57M267 214h64" stroke="#59534e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type DashboardStage = "wireframe" | "partial" | "finished" | "support";

function DashboardVisual({ stage }: { stage: DashboardStage }) {
  const filled = stage !== "wireframe";
  const finished = stage === "finished" || stage === "support";

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={`Dashboard ${stage} preview`}>
      <rect width="400" height="300" fill="#141211" />
      <rect x="20" y="18" width="360" height="264" rx="12" fill="#191817" stroke="#34312f" />
      <path d="M20 58h360M112 58v224" stroke="#34312f" />
      <circle cx="42" cy="38" r="5" fill="#77716b" />
      <path d="M57 38h46" stroke="#aaa39c" strokeWidth="3" strokeLinecap="round" />
      <circle cx="346" cy="38" r="4" fill="#77716b" />
      <circle cx="362" cy="38" r="4" fill="#77716b" />
      <path d="M38 82h54M38 108h43M38 134h50M38 160h38M38 186h49" stroke="#68615b" strokeWidth="3" strokeLinecap="round" />
      <text x="128" y="83" fill={filled ? "#e7e2dc" : "#8f8983"} fontSize="14" fontWeight="500">{filled ? "Overview" : ""}</text>
      {!filled && <path d="M128 76h74" stroke="#817a73" strokeWidth="4" strokeLinecap="round" />}
      <g fill={filled ? "#211f1d" : "none"} stroke="#4a4541">
        <rect x="128" y="98" width="70" height="53" rx="6" />
        <rect x="207" y="98" width="70" height="53" rx="6" />
        <rect x="286" y="98" width="70" height="53" rx="6" />
        <rect x="128" y="163" width="228" height="94" rx="6" />
      </g>
      {filled && (
        <>
          <text x="137" y="116" fill="#8f8983" fontSize="8">ORDERS</text>
          <text x="137" y="139" fill="#e7e2dc" fontSize="15" fontWeight="500">128</text>
          <text x="216" y="116" fill="#8f8983" fontSize="8">REVENUE</text>
          <text x="216" y="139" fill="#e7e2dc" fontSize="15" fontWeight="500">$4.2k</text>
          <text x="295" y="116" fill="#8f8983" fontSize="8">VISITORS</text>
          <text x="295" y="139" fill="#e7e2dc" fontSize="15" fontWeight="500">842</text>
          <path d="M143 237v-18M165 237v-34M187 237v-25M209 237v-43M231 237v-29M253 237v-50M275 237v-36M297 237v-55M319 237v-40" stroke="#9b938b" strokeWidth="7" strokeLinecap="round" />
          <path d="M136 244h202" stroke="#49433e" />
        </>
      )}
      {!filled && (
        <g stroke="#68615b" strokeWidth="2" fill="none">
          <path d="M138 115h42M217 115h42M296 115h42M138 132h28M217 132h32M296 132h25" />
          <path d="M142 239v-18M166 239v-37M190 239v-25M214 239v-44M238 239v-29M262 239v-50M286 239v-35M310 239v-52M334 239v-40" />
          <path d="M138 247h206" />
        </g>
      )}
      {stage === "partial" && <circle cx="343" cy="84" r="4" fill="#ff6a2b" />}
      {stage === "finished" && (
        <g>
          <rect x="304" y="69" width="48" height="20" rx="10" fill="#292522" />
          <circle cx="314" cy="79" r="3" fill="#ff6a2b" />
          <text x="321" y="82" fill="#d8d1c9" fontSize="8">LIVE</text>
        </g>
      )}
      {stage === "support" && (
        <g>
          <rect x="284" y="177" width="62" height="70" rx="5" fill="#211f1d" stroke="#ff6a2b" />
          <text x="291" y="191" fill="#8f8983" fontSize="7">NEW WIDGET</text>
          <path d="M292 204h45M292 216h32M292 229h38" stroke="#b8b2ac" strokeWidth="2" strokeLinecap="round" />
          <circle cx="334" cy="190" r="3" fill="#ff6a2b" />
        </g>
      )}
    </svg>
  );
}

function StepVisual({ index }: { index: number }) {
  if (index === 0) return <NotesVisual />;
  if (index === 1) return <PlanVisual />;
  const stages: DashboardStage[] = ["wireframe", "partial", "finished", "support"];
  return <DashboardVisual stage={stages[index - 2] ?? "wireframe"} />;
}

export function ProcessTimeline() {
  return (
    <section className="section" id="process" aria-labelledby="process-h">
      <div className="wrap">
        <div className="section-head process-heading">
          <h2 id="process-h">How we build your software.</h2>
        </div>

        <div className="process-grid">
          {siteConfig.process.map((item, index) => (
            <article className="process-tile" key={item.step}>
              <div className="process-visual">
                <StepVisual index={index} />
              </div>
              <div className="process-tile__copy">
                <div className="process-tile__heading">
                  <span className="process-tile__number mono">{item.step}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
