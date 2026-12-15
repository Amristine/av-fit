// @ts-nocheck
"use client";
import { useEffect, useState } from "react";
import { Dumbbell, ClipboardList, ChartNoAxesColumnIncreasing, UserRound, Pill, Menu as MenuIcon, X, Sun, Moon } from "lucide-react";


const Row = ({ a, b }) => (
  <div className="r"><span>{a}</span><b>{b}</b></div>
);
const Bar = ({ w }) => (
  <div className="bar"><i style={{ width: w }} /></div>
);

const TOOLS = [
  { icon: Dumbbell, title: "Workout tracker", text: "Log every set, rep and weight in one tap, with a rest timer that keeps your music playing.",
    screen: ["Incline bench press", [["Set 1", "70 × 10"], ["Set 2", "70 × 9"], ["Set 3", "72.5 × 8"], ["Rest", "1:58"]]] },
  { icon: ClipboardList, title: "Programs & routines", text: "Follow a ready-made program or build your own. Your next workout is always ready.",
    screen: ["Today: Upper A", [["Bench press", "4 sets"], ["Row", "3 sets"], ["Next: Lower A", "Tomorrow"]]] },
  { icon: ChartNoAxesColumnIncreasing, title: "Progress", text: "Volume, consistency and personal bests, so you can see your training pay off.",
    screen: ["This month", [["Workouts", "14"], ["Volume", "48,200 kg"]], "75%"] },
  { icon: UserRound, title: "Body check-ins", text: "Weight, body fat, measurements and photos, with the trend on one chart.",
    screen: ["Check-in", [["Weight", "78.4 kg"], ["Body fat", "15.2%"]], "58%"] },
  { icon: Pill, title: "Supplements", text: "Tick off your daily stack and get a warning before anything runs out.",
    screen: ["Daily stack", [["Creatine", "Taken"], ["Vitamin D", "Taken"], ["Protein", "6 days left"]]] },
];

const PLANS = [
  { id: "m", icon: "1", name: "Monthly", price: "TBA", sub: "Details coming soon", note: "Flexible" },
  { id: "q", icon: "3", name: "Quarterly", price: "TBA", sub: "Details coming soon", note: "Coming soon" },
  { id: "y", icon: "12", name: "Annually", price: "TBA", sub: "Details coming soon", note: "Coming soon", best: true },
];

const FAQS = [
  ["What is AV FIT?", "Your space to plan training, log workouts and track progress from any device."],
  ["Is it an app?", "AV FIT runs in your browser, so there is nothing to download. It works on phones and computers."],
  ["How do I access it?", "Open AV FIT in your browser and use the available features."],
  ["Can I use it for free?", "AV FIT has a free starting option. Pro plan details will be shared when confirmed."],
  ["What is Pro?", "Pro plan features and availability will be announced here when confirmed."],
];

const COMPARE = [
  ["Plan features and limits", "To be confirmed", "To be confirmed"],
];

function useCountdown(ms) {
  const [target] = useState(() => Date.now() + ms);
  const [left, setLeft] = useState(ms);
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);
  const d = 864e5, h = 36e5;
  return [Math.floor(left / d), Math.floor((left % d) / h), Math.floor((left % h) / 6e4), Math.floor((left % 6e4) / 1e3)]
    .map((n) => String(n).padStart(2, "0"));
}

function ToolScreen({ tool }) {
  const [title, rows, bar] = tool.screen;
  return (
    <div className="ph" aria-live="polite">
      <h4>{title}</h4>
      {rows.map(([a, b]) => <Row key={a} a={a} b={b} />)}
      {bar && <Bar w={bar} />}
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState("light"); // Light mode by default
  const [tool, setTool] = useState(0);
  const [plan, setPlan] = useState("y");

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.dataset.theme = theme;
    else delete root.dataset.theme;
  }, [theme]);

  const toggleTheme = () => {
    const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };

  const price = PLANS.find((p) => p.id === plan).price;

  return (
    <>
      <header className="top">
        <div className="w nav-inner">
          <a className="logo" href="#top" onClick={() => setMenu(false)}>AV FIT<span className="logo-dot">.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            { [["#how", "How it works"], ["#tools", "Tools"], ["#plans", "Pricing"], ["#faq", "FAQ"]].map(([h, l]) => (
              <a key={h} href={h}>{l}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-cta" href="#plans">Get started <span aria-hidden="true">↗</span></a>
            <button className="ib theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="ib menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X size={21} /> : <MenuIcon size={21} />}
            </button>
          </div>
        </div>
        <nav className={"menu" + (menu ? " on" : "")} aria-label="Mobile navigation">
          { [["#how", "How it works"], ["#tools", "Tools"], ["#plans", "Pricing"], ["#faq", "FAQ"]].map(([h, l]) => (
            <a key={h} href={h} onClick={() => setMenu(false)}>{l}<span aria-hidden="true">↗</span></a>
          ))}
          <a className="mobile-cta" href="#plans" onClick={() => setMenu(false)}>Get started <span aria-hidden="true">→</span></a>
        </nav>
      </header>

      <main id="top">
        <div className="w hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="kick">Your fitness command center</span>
              <h1>Your training.<br />Your progress.<br /><em>One hub.</em></h1>
              <p className="lead">Build your workouts, track your lifts, manage your nutrition and see yourself getting stronger. Everything you need to transform your physique, in one place.</p>
              <a className="btn" href="#plans">Start training for free →</a>
              <small>No credit card required · No download needed</small>
            </div>
            <div className="hero-devices" aria-label="AV FIT workout dashboard previews">
              <img className="hero-monitor" src="/images/Transparent%20Fitness%20Dashboard%20Cutout.png" alt="AV FIT workout dashboard displayed on a desktop monitor" />
              <img className="hero-phone" src="/images/Anime%20Fitness%20Dashboard%20Phone%20Mockup.png" alt="AV FIT workout dashboard on a phone" />
            </div>
          </div>
          <div className="chk"><span>Free to start</span><span>Any device</span><span>No credit card</span></div>
        </div>

        <section id="how">
          <div className="w how">
            <div className="fig">
              <img className="how-standing how-standing-frame frame-one" src="/images/White-Haired%20Anime%20Muscle%20Pose.png" alt="Anime character muscle pose" />
              <img className="how-standing how-standing-frame frame-two" src="/images/anime_dumbbell_character_transparent.png" alt="Anime character holding dumbbells" />
              <img className="how-pushup" src="/images/anime_pushup_background_removed.gif" alt="Anime character doing push-ups" />
            </div>
            <div>
              <h2>How does it work?</h2>
              <p style={{ marginTop: 10, color: "var(--navy2)" }}>No gimmicks. No confusion. Just a clear system for building muscle.</p>
              <div className="st">
                {[["01", "Plan it.", "Create your own program or follow a ready-made training plan."],
                  ["02", "Train it.", "Log your sets, reps and weights. Focus on your workout."],
                  ["03", "Track it.", "See your strength, physique and consistency improve over time."]].map(([n, t, p]) => (
                  <Step key={n} n={n} title={t} text={p} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tools">
          <div className="w c">
            <h2>Every tool.<br />One mission.</h2>
            <p style={{ marginTop: 10, color: "var(--navy2)" }}>Everything you need to build a stronger version of yourself.</p>
          </div>
          <div className="w tool">
            <div className="tl" role="tablist" aria-label="Hub tools">
              {TOOLS.map((t, i) => (
                <button key={t.title} className="ti" role="tab" aria-selected={tool === i} onClick={() => setTool(i)}>
                  <span className="ic" aria-hidden="true"><t.icon size={21} strokeWidth={2.2} /></span>
                  <div><strong>{t.title}</strong><span>{t.text}</span></div>
                </button>
              ))}
            </div>
            <ToolScreen tool={TOOLS[tool]} />
          </div>
        </section>

        <section>
          <div className="w c">
            <h2>And that’s just the start. More Pro features are coming.</h2>
            <div className="float">
              <div className="ph" aria-hidden="true"><Row a="Monthly report" b="May" /><Bar w="70%" /><Row a="Workouts" b="18" /></div>
              <span className="tile" style={{ "--r": "-6deg", background: "var(--blue)", left: "2%", top: "6%" }}>Body<br />stats</span>
              <span className="tile" style={{ "--r": "5deg", background: "var(--s5)", right: "2%", top: "2%" }}>Monthly<br />reports</span>
              <span className="tile" style={{ "--r": "-4deg", background: "var(--s2)", right: "8%", top: "48%" }}>Supple-<br />ments</span>
              <span className="tile" style={{ "--r": "6deg", background: "var(--s4)", left: "6%", bottom: "8%" }}>Recipes</span>
              <span className="tile" style={{ "--r": "-5deg", background: "var(--s3)", right: "22%", bottom: 0 }}>Custom<br />exercises</span>
            </div>
          </div>
        </section>

        <section>
          <div className="w c">
            <span className="kick">Your training. Your choice.</span>
            <h2 style={{ marginTop: 8 }}>Two paths. <em>One mission.</em></h2>
            <div className="cards" style={{ textAlign: "left" }}>
              <div className="card">
                <span className="ic">▤</span><h3>Build your own.</h3>
                <p>Already have a routine? Create your own program and train your way.</p>
                <span className="kick">Free to get started</span>
                <a className="btn o" href="#plans">Create my program</a>
              </div>
              <div className="card dk">
                <span className="ic">◆</span><h3>Follow our system.</h3>
                <p>Get a complete training system and follow it directly inside the hub.</p>
                <span className="kick" style={{ color: "var(--blue)" }}>Pro included for a limited time</span>
                <a className="btn b" href="#plans">Explore programs</a>
              </div>
            </div>
          </div>
        </section>

        <section id="plans">
          <div className="w c">
            <h2>Free to start.<br />Pro to level up.</h2>
            <div className="cards" style={{ textAlign: "left" }}>
              <div className="card">
                <h3>AV FIT</h3><p>Everything you need to get started.</p>
                <div className="big">$0 <small style={{ font: "600 1rem var(--f)" }}>Free forever</small></div>
                <ul className="t">{["Unlimited workouts", "Calorie and macro targets", "3 custom routines", "Basic progress tracking", "Achievements"].map((x) => <li key={x}>{x}</li>)}</ul>
                <a className="btn o full" href="#">Start for free</a>
              </div>
              <div className="card dk">
                <span className="badge">PRO</span>
                <h3>AV FIT Pro</h3><p>Unlock your full training potential.</p>
                <div className="big">{price} <small style={{ font: "600 1rem var(--f)" }}>/ month</small></div>
                <ul className="t">{["Everything in Free", "Unlimited custom routines", "Advanced progress tracking", "Full workout history", "Supplement tracker", "Progress photos"].map((x) => <li key={x}>{x}</li>)}</ul>
                <a className="btn b full" href="#">Explore Pro</a>
              </div>
            </div>

            <p style={{ marginTop: 22, fontWeight: 800 }}>Compare all features ↓</p>
            <div className="tw" style={{ textAlign: "left" }}>
              <table>
                <thead><tr><th>Feature</th><th>Free</th><th>Pro</th></tr></thead>
                <tbody>{COMPARE.map(([f, a, b]) => <tr key={f}><td>{f}</td><td>{a}</td><td>{b}</td></tr>)}</tbody>
              </table>
            </div>

            <h2 style={{ marginTop: 56, fontSize: "clamp(1.5rem,3.4vw,2.2rem)" }}>Choose your Pro plan</h2>
            <div className="pl">
              {PLANS.map((p) => (
                <button key={p.id} className="pb" aria-pressed={plan === p.id} onClick={() => setPlan(p.id)}>
                  {p.best && <em>BEST VALUE</em>}
                  <span className="ic">{p.icon}</span>
                  <span className="kick">{p.name}</span>
                  <strong>{p.price}</strong>
                  <span>{p.sub}</span>
                  <b>{p.note}</b>
                </button>
              ))}
            </div>
            <p style={{ marginTop: 20, color: "var(--navy2)" }}>Pro pricing, billing and trial details have not been published yet.</p>
          </div>
        </section>

        <section>
          <div className="w">
            <div className="card ins">
              <span className="ic">⌂</span>
              <div>
                <span className="kick">Always with you</span>
                <h2 style={{ margin: "6px 0 8px", fontSize: "1.8rem" }}>Your gym. In your pocket.</h2>
                <p style={{ color: "var(--navy2)" }}>Open AV FIT in your browser on your phone or computer and pick up where you left off.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="w">
            <h2 className="c">Frequently asked questions</h2>
            {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>
      </main>

      <footer>
        <div className="w">
          <div className="fg">
            <div><a className="logo" href="#top">AV FIT</a><p style={{ marginTop: 8, color: "var(--navy2)" }}>Train with purpose. Progress with confidence.</p></div>
            <div><h4>EXPLORE</h4><a href="#">Programs</a><a href="#">Guides</a><a href="#">Exercise library</a></div>
            <div><h4>TOOLS</h4><a href="#">Calorie &amp; macro</a><a href="#">Body fat</a><a href="#">BMI</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}

function Step({ n, title, text }) {
  return (
    <>
      <span className="k">STEP {n}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </>
  );
}