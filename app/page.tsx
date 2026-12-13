"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight,
  Dumbbell, Menu, Smartphone, Timer, TrendingUp, Trophy, X, Zap, Activity,
  ClipboardList, Apple, ChartNoAxesCombined, ShieldCheck, Play, Star
} from "lucide-react";

const features = [
  { icon: Dumbbell, title: "WORKOUT TRACKER", text: "Log every set, rep and weight. Keep your focus on the work, not the paperwork." },
  { icon: ClipboardList, title: "PROGRAMS & ROUTINES", text: "Build your own split or follow a plan. Your next session is always ready." },
  { icon: TrendingUp, title: "PROGRESS", text: "See your volume, consistency and personal bests move in the right direction." },
  { icon: Activity, title: "BODY CHECK-INS", text: "Keep an eye on your weight, measurements and progress over time." },
  { icon: Apple, title: "NUTRITION", text: "Set calorie and macro targets that support the way you want to train." },
];

const faqs = [
  ["What is AV FIT?", "AV FIT is your training hub: plan workouts, log sets, track progress and keep your fitness routine organised in one place."],
  ["Is AV FIT an app?", "AV FIT is designed as a responsive web app. You can use it in your browser on your phone, tablet or computer."],
  ["Can I use it for free?", "Yes. Start with the free plan and upgrade only if you need the extra tools."],
  ["Can I create my own workout plan?", "Yes. You can create routines that fit your schedule, goals and available equipment."],
  ["Can I track my progress?", "The product direction includes workout history, personal bests and body check-ins so you can follow your progress."],
  ["Do I need to download anything?", "No app-store download is required to explore this landing page. The product can be opened in a modern browser."],
  ["Can beginners use AV FIT?", "Absolutely. Start with a simple routine, learn the movements and build consistency one session at a time."],
  ["Can I cancel a Pro plan?", "Plan and billing controls will be available when subscriptions are connected."],
];

function Brand() {
  return <a className="brand" href="#top" aria-label="AV FIT home"><span className="brand-mark"><Dumbbell size={19}/></span><span>AV<span className="brand-accent">FIT</span><small>TRAIN WITH PURPOSE</small></span></a>;
}

function PhonePreview() {
  return <div className="phone-wrap" aria-label="Workout tracker preview">
    <div className="phone">
      <div className="phone-notch"/>
      <div className="phone-head"><span>9:41</span><span>● ● ▰</span></div>
      <div className="phone-brand">AV FIT <span>•••</span></div>
      <div className="phone-greeting">TODAY'S WORKOUT <b>UPPER BODY A</b></div>
      <div className="phone-stat-row"><div><small>VOLUME</small><b>4,820 <i>kg</i></b></div><div><small>EXERCISES</small><b>06 <i>/ 08</i></b></div></div>
      <div className="exercise-card"><div className="exercise-title"><b>BENCH PRESS</b><span className="tag">CHEST</span></div><small>Last session · 60 kg × 8</small><div className="set-head"><span>SET</span><span>KG</span><span>REPS</span><span>✓</span></div>{[1,2,3].map(n=><div className="set-row" key={n}><b>{n}</b><strong>60</strong><strong>{n===3?"7":"8"}</strong><span className="checked"><Check size={12}/></span></div>)}</div>
      <div className="exercise-card second"><div className="exercise-title"><b>INCLINE DUMBBELL</b><span className="tag">CHEST</span></div><small>Next exercise</small><div className="set-row muted"><b>1</b><strong>22</strong><strong>10</strong><span>○</span></div><div className="set-row muted"><b>2</b><strong>22</strong><strong>10</strong><span>○</span></div></div>
      <div className="phone-bottom"><Timer size={15}/> 01:58 <span>FINISH WORKOUT</span></div>
    </div>
    <div className="float-chip chip-one"><Trophy size={17}/><span><b>NEW PR!</b><small>Bench press · 70 kg</small></span></div>
    <div className="float-chip chip-two"><TrendingUp size={17}/><span><b>+12.5%</b><small>Volume this month</small></span></div>
  </div>;
}

function MiniDashboard() {
  return <div className="dashboard">
    <div className="dash-top"><span className="dash-logo">AV FIT</span><span className="dash-avatar">A</span></div>
    <div className="dash-welcome">YOUR TRAINING OVERVIEW <b>Let's get to work.</b></div>
    <div className="dash-stats"><div><small>WORKOUTS</small><b>18</b><em>this month</em></div><div><small>TOTAL VOLUME</small><b>24.8k</b><em>kg lifted</em></div><div><small>STREAK</small><b>12 <i>days</i></b><em>keep it going</em></div></div>
    <div className="dash-chart"><div><b>YOUR PROGRESS</b><small>Training volume · 8 weeks</small></div><div className="chart-bars">{[28,38,33,52,45,66,58,82,73,96,85,100].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div><div className="chart-labels"><span>WEEK 01</span><span>WEEK 08</span></div></div>
    <div className="dash-bottom"><div><b>NEXT UP</b><span>Lower body · 6 exercises</span></div><button>VIEW PLAN <ArrowRight size={13}/></button></div>
  </div>;
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  return <main id="top">
    <div className="announcement"><span>✳</span> YOUR TRAINING. YOUR PROGRESS. ONE HUB. <span className="announcement-right">BUILT FOR THE LONG GAME <ArrowUpRight size={12}/></span></div>
    <header className="nav container">
      <Brand/>
      <nav className={menuOpen ? "nav-links show" : "nav-links"}><a href="#how">HOW IT WORKS</a><a href="#features">FEATURES</a><a href="#plans">PLANS</a><a href="#faq">FAQ</a></nav>
      <div className="nav-actions"><a className="login" href="#plans">LOG IN <ArrowUpRight size={13}/></a><a className="button button-small btn-rays" href="#plans">GET STARTED <ArrowRight size={14}/></a></div>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> YOUR ALL-IN-ONE FITNESS HUB</div>
        <h1>YOUR TRAINING.<br/>YOUR PROGRESS.<br/><span>ONE HUB.</span></h1>
        <p className="hero-lead">A better way to train starts with a plan. Build your workouts, track every rep, and see your progress come to life. Everything you need to keep moving forward, in one place.</p>
        <div className="hero-buttons"><a className="button btn-rays" href="#plans">START TRAINING FOR FREE <ArrowRight size={16}/></a><a className="text-link" href="#how">SEE HOW IT WORKS <ArrowDown size={14}/></a></div>
        <div className="hero-note"><ShieldCheck size={15}/> FREE TO START <span/> <Smartphone size={15}/> ANY DEVICE <span/> <Zap size={14}/> BUILT FOR PROGRESS</div>
      </div>
      <div className="hero-visual"><div className="hero-spark spark-a">✳</div><div className="hero-spark spark-b">✦</div><div className="device-back"><MiniDashboard/></div><PhonePreview/><div className="hero-caption">YOUR TRAINING COMMAND CENTER <ArrowUpRight size={13}/></div></div>
    </section>

    <section className="how section container" id="how">
      <div className="how-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="athlete"><div className="athlete-head"/><div className="athlete-body"/><div className="athlete-arm left"/><div className="athlete-arm right"/><div className="athlete-leg left"/><div className="athlete-leg right"/><div className="barbell"><i/><b/><i/></div></div><div className="art-stamp">SHOW UP.<br/>LEVEL UP.</div></div>
      <div className="how-copy"><div className="eyebrow">A SIMPLE SYSTEM. REAL PROGRESS.</div><h2>HOW DOES IT<br/>WORK?</h2><p className="section-intro">No guesswork. No scattered notes. Just a simple system to keep your training on track.</p>
        {[["01","PLAN IT.","Build your own routine or choose a training plan that fits your goals."],["02","TRAIN IT.","Log your sets, reps and weights. Focus on showing up and doing the work."],["03","TRACK IT.","Watch your strength, consistency and confidence grow over time."]].map(([n,t,d])=><div className="step" key={n}><span>{n}</span><div><b>{t}</b><p>{d}</p></div><ArrowUpRight size={16}/></div>)}
      </div>
    </section>

    <section className="features section container" id="features">
      <div className="section-heading centered"><div className="eyebrow">LESS GUESSING. MORE DOING.</div><h2>EVERY TOOL.<br/><span>ONE MISSION.</span></h2><p>Everything you need to build a stronger, more consistent you.</p></div>
      <div className="feature-layout"><div className="feature-list">{features.map((f,i)=><div className="feature-row" key={f.title}><div className="feature-icon"><f.icon size={19}/></div><div><h3>{f.title}</h3><p>{f.text}</p></div><span className="feature-index">0{i+1}</span></div>)}</div><div className="feature-phone"><PhonePreview/></div></div>
    </section>

    <section className="extras section container">
      <div className="extras-heading"><span className="eyebrow">AND THAT'S JUST THE START.</span><h2>MORE TOOLS.<br/>MORE MOMENTUM.</h2><p>One place to keep every part of your fitness journey moving.</p></div>
      <div className="tool-cloud"><div className="tool-tile tile-a"><Trophy/><b>ACHIEVEMENTS</b></div><div className="tool-tile tile-b"><ChartNoAxesCombined/><b>INSIGHTS</b></div><div className="tool-tile tile-c"><Apple/><b>NUTRITION</b></div><div className="tool-tile tile-d"><ClipboardList/><b>ROUTINES</b></div><div className="tool-tile tile-e"><Activity/><b>CHECK-INS</b></div><div className="tool-sheet"><div className="sheet-head">YOUR WEEKLY CHECK-IN <span>•••</span></div><div className="sheet-line"/><div className="sheet-line short"/><div className="sheet-progress"><i/><i/><i/><i/></div><div className="sheet-copy">SMALL STEPS.<br/>BIG CHANGES.</div></div></div>
    </section>

    <section className="paths section container">
      <div className="section-heading centered"><div className="eyebrow">YOUR TRAINING. YOUR CHOICE.</div><h2>TWO PATHS.<br/><span>ONE MISSION.</span></h2></div>
      <div className="path-grid"><article className="path-card"><div className="path-icon"><Dumbbell/></div><div className="eyebrow">THE DIY ROUTE</div><h3>BUILD YOUR OWN.</h3><p>Already have a plan? Make it yours. Create your routines, log your sessions and own your progress.</p><ul><li><Check/> Custom workouts</li><li><Check/> Flexible routines</li><li><Check/> Progress tracking</li></ul><a className="outline-button" href="#plans">CREATE MY PROGRAM <ArrowRight size={14}/></a></article><article className="path-card path-dark"><div className="path-icon"><Zap/></div><div className="eyebrow">THE GUIDED ROUTE</div><h3>FOLLOW MY SYSTEM.</h3><p>Want a clear direction? Follow a structured training system and let every session build on the last.</p><ul><li><Check/> Guided training plans</li><li><Check/> Clear progression</li><li><Check/> Train with purpose</li></ul><a className="light-button btn-rays btn-rays--light" href="#plans">EXPLORE PROGRAMS <ArrowRight size={14}/></a></article></div>
    </section>

    <section className="reviews section container">
      <div className="reviews-top"><div><div className="eyebrow">REAL PEOPLE. REAL WORK.</div><h2>MEMBER<br/>REVIEWS.</h2><div className="stars">★★★★★ <small>5.0 / 5 MEMBER RATING</small></div></div><a className="button button-small btn-rays" href="#plans">START YOUR STORY <ArrowRight size={14}/></a></div>
      <div className="review-grid">{[{name:"ALEX R.",role:"MEMBER",quote:"Finally, a place where I can keep my workouts organised. I know what I'm doing when I walk into the gym."},{name:"JORDAN M.",role:"MEMBER",quote:"Seeing my numbers improve week after week keeps me coming back. Simple, clear and actually useful."},{name:"SAM K.",role:"MEMBER",quote:"I stopped jumping between random plans. Having everything in one place makes staying consistent easier."}].map((r,i)=><article className="review-card" key={r.name}><div className="review-stars">★★★★★</div><p>“{r.quote}”</p><div className="review-person"><span className="review-avatar">{r.name[0]}</span><span><b>{r.name}</b><small>{r.role}</small></span><span className="review-number">0{i+1}</span></div></article>)}</div>
    </section>

    <section className="pricing section container" id="plans">
      <div className="section-heading centered"><div className="eyebrow">START WHERE YOU ARE.</div><h2>FREE TO START.<br/><span>PRO TO LEVEL UP.</span></h2><p>Build your foundation. Unlock more when you're ready.</p></div>
      <div className="price-grid"><article className="price-card"><div className="plan-label">THE STARTING POINT</div><h3>AV FIT <span>FREE</span></h3><p>Everything you need to get moving.</p><div className="price">$0 <small>/ forever</small></div><div className="price-rule"/><ul>{["Workout tracking","Up to 3 custom routines","Basic progress tracking","Training history","Core fitness tools"].map(x=><li key={x}><Check/>{x}</li>)}</ul><a className="outline-button" href="mailto:hello@avfit.app?subject=AV%20FIT%20Free%20Access">START FOR FREE <ArrowRight size={14}/></a><small className="plan-foot">NO CARD REQUIRED</small></article><article className="price-card price-pro"><div className="pro-ribbon">GO FURTHER</div><div className="plan-label">THE FULL EXPERIENCE</div><h3>AV FIT <span>PRO</span></h3><p>For the ones ready to push further.</p><div className="price">$9.99 <small>/ month</small></div><div className="price-rule"/><ul>{["Everything in Free","Unlimited custom routines","Advanced progress insights","Full training history","More tools to stay on track"].map(x=><li key={x}><Check/>{x}</li>)}</ul><a className="light-button btn-rays btn-rays--light" href="mailto:hello@avfit.app?subject=AV%20FIT%20Pro%20Access">EXPLORE PRO <ArrowRight size={14}/></a><small className="plan-foot">CANCEL ANYTIME</small></article></div>
      <a className="compare-link" href="#comparison">COMPARE ALL FEATURES <ArrowDown size={13}/></a>
      <div className="comparison" id="comparison"><div className="comparison-title"><span>FEATURE</span><b>FREE</b><b>PRO</b></div>{[["Workout tracking","✓","✓"],["Custom routines","3","UNLIMITED"],["Progress overview","BASIC","ADVANCED"],["Workout history","✓","FULL"],["Extra tools","—","✓"]].map(row=><div className="comparison-row" key={row[0]}><span>{row[0]}</span><b>{row[1]}</b><b>{row[2]}</b></div>)}</div>
    </section>

    <section className="pocket container"><div className="pocket-icon"><Smartphone size={45}/><span>AV</span></div><div><div className="eyebrow">YOUR TRAINING GOES WITH YOU.</div><h2>YOUR GYM.<br/>IN YOUR POCKET.</h2><p>Pick up where you left off. Your training hub, ready whenever you are.</p></div><a className="button btn-rays" href="#plans">GET STARTED <ArrowRight size={15}/></a></section>

    <section className="faq section container" id="faq"><div className="section-heading centered"><div className="eyebrow">GOOD QUESTIONS. STRAIGHT ANSWERS.</div><h2>FREQUENTLY ASKED<br/><span>QUESTIONS.</span></h2></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={openFaq===i?"faq-item active":"faq-item"} key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><ChevronDown size={18}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></section>

    <footer className="footer"><div className="container"><div className="footer-main"><div><Brand/><p>Train with purpose.<br/>Progress with confidence.</p></div><div className="footer-links"><div><b>EXPLORE</b><a href="#how">How it works</a><a href="#features">Features</a><a href="#plans">Plans</a></div><div><b>SUPPORT</b><a href="#faq">FAQs</a><a href="mailto:hello@avfit.app">Contact</a><a href="#top">Back to top ↑</a></div></div></div><div className="footer-bottom"><span>© 2026 AV FIT. BUILT FOR PROGRESS.</span><span>MADE TO MOVE YOU. <Dumbbell size={13}/></span></div></div></footer>
  </main>;
}