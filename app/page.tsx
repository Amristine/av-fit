// @ts-nocheck
"use client";
import { useEffect, useState } from "react";
import { Dumbbell, ClipboardList, ChartNoAxesColumnIncreasing, UserRound, Pill, Menu as MenuIcon, X, Sun, Moon, Utensils, Zap } from "lucide-react";
import ProgramCheckout from "./components/ProgramCheckout";


const TOOLS = [
  { icon: ClipboardList, title: "Programs & routines", text: "Follow a personalised program made for you. Your next workout is always ready.",
    screen: ["Today: Upper A", [["Bench press", "4 sets"], ["Row", "3 sets"], ["Next: Lower A", "Tomorrow"]] ] },
  { icon: ChartNoAxesColumnIncreasing, title: "Progress", text: "Volume, consistency and personal bests, so you can see your training pay off.",
    screen: ["This month", [["Workouts", "14"], ["Volume", "48,200 kg"]], "75%"] },
  { icon: UserRound, title: "Body check-ins", text: "Weight, body fat, measurements and photos, with the trend on one chart.",
    screen: ["Check-in", [["Weight", "78.4 kg"], ["Body fat", "15.2%"]], "58%"] },
  { icon: Pill, title: "Supplements", text: "Tick off your daily stack and get a warning before anything runs out.",
    screen: ["Daily stack", [["Creatine", "Taken"], ["Vitamin D", "Taken"], ["Protein", "6 days left"]]] },
];

const Row = ({ a, b }) => (
  <div className="r"><span>{a}</span><b>{b}</b></div>
);
const Bar = ({ w }) => (
  <div className="bar"><i style={{ width: w }} /></div>
);



const PLANS = [
  { id: "m", icon: "1", name: "Monthly", price: "TBA", sub: "Details coming soon", note: "Flexible" },
  { id: "q", icon: "3", name: "Quarterly", price: "TBA", sub: "Details coming soon", note: "Coming soon" },
  { id: "y", icon: "12", name: "Annually", price: "TBA", sub: "Details coming soon", note: "Coming soon", best: true },
];

const FAQS = [
  ["Do I need any equipment?", "Very little. Most exercises use your body weight. A few use a pull-up bar, a backpack or water bottles for weight, and a sturdy chair."],
  ["Is it suitable for beginners?", "Yes. The day-one trial places you at the right starting level, and the schedules are built to be simple to follow."],
  ["Will I build muscle with this program?", "Yes. It covers every major muscle and teaches you how to add difficulty over time, which is what builds muscle."],
  ["How do I access the program after purchase?", "After payment is confirmed, use the access button on the success page to download the program."],
  ["Is this a recurring subscription?", "No. KAKUSEI 60 is a one-time payment for the 60-day training program."],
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
          <a className="logo" href="#top" onClick={() => setMenu(false)}>Kakusei<span className="logo-dot">.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            { [["#how", "How it works"], ["#tools", "Tools"], ["#program", "Pricing"], ["#faq", "FAQ"]].map(([h, l]) => (
              <a key={h} href={h}>{l}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-cta" href="#program">Get started <span aria-hidden="true">↗</span></a>
            <button className="ib theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="ib menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X size={21} /> : <MenuIcon size={21} />}
            </button>
          </div>
        </div>
        <nav className={"menu" + (menu ? " on" : "")} aria-label="Mobile navigation">
          { [["#how", "How it works"], ["#tools", "Tools"], ["#program", "Pricing"], ["#faq", "FAQ"]].map(([h, l]) => (
            <a key={h} href={h} onClick={() => setMenu(false)}>{l}<span aria-hidden="true">↗</span></a>
          ))}
          <a className="mobile-cta" href="#program" onClick={() => setMenu(false)}>Get started <span aria-hidden="true">→</span></a>
        </nav>
      </header>

      <main id="top">
        <div className="w hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="kick">Your fitness command center</span>
              <h1>Your training.<br />Your progress.<br /><em>One hub.</em></h1>
              <p className="lead">Build your workouts, track your lifts, manage your nutrition and see yourself getting stronger. Everything you need to transform your physique, in one place.</p>
              <a className="btn" href="#program">Start KAKUSEI 60 →</a>
            </div>
            <div className="hero-devices" aria-label="Kakusei workout dashboard previews">
              <img className="hero-monitor" src="/images/Transparent%20Fitness%20Dashboard%20Cutout.png" alt="Kakusei workout dashboard displayed on a desktop monitor" />
              <img className="hero-phone" src="/images/Anime%20Fitness%20Dashboard%20Phone%20Mockup.png" alt="Kakusei workout dashboard on a phone" />
            </div>
          </div>
          <div className="chk"><span><Dumbbell size={18} strokeWidth={2.2} aria-hidden="true" />No Gym Needed</span><span><Utensils size={18} strokeWidth={2.2} aria-hidden="true" />Training + Nutrition</span><span><Zap size={18} strokeWidth={2.2} aria-hidden="true" />Instant Access</span></div>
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
                { [["01", "FIND YOUR RANK", "Take the Day One Ranking Trial and see exactly where you stand."],
                  ["02", "CHOOSE YOUR PATH", "Pick the training schedule you’ll keep consistently — 3 days or 5 days."],
                  ["03", "FOLLOW YOUR PATH", "Open the workout and do what it says. Every exercise, set and rest time is already planned."],
                  ["04", "RISE", "Retest at the end of your 60 days and see how strong you’ve become."]].map(([n, t, p]) => (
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
          <div className="w">
            <div className="card ins">
              <span className="ic">⌂</span>
              <div>
                <span className="kick">Always with you</span>
                <h2 style={{ margin: "6px 0 8px", fontSize: "1.8rem" }}>Your gym. In your pocket.</h2>
                <p style={{ color: "var(--navy2)" }}>Open Kakusei in your browser on your phone or computer and pick up where you left off.</p>
              </div>
            </div>
          </div>
        </section>
        <ProgramCheckout />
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
            <div><a className="logo" href="#top">Kakusei</a><p style={{ marginTop: 8, color: "var(--navy2)" }}>Train with purpose. Progress with confidence.</p></div>
            <div><h4>EXPLORE</h4><a href="#program">KAKUSEI 60</a><a href="#how">How it works</a><a href="#faq">FAQs</a></div>
            <div><h4>LEGAL &amp; SUPPORT</h4><a href="/policies/terms-and-conditions">Terms &amp; Conditions</a><a href="/policies/refund-policy">Refund &amp; Cancellation</a><a href="/policies/privacy-policy">Privacy Policy</a><a href="/policies/delivery-policy">Delivery Policy</a><a href="/policies/contact-us">Contact Us</a></div>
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