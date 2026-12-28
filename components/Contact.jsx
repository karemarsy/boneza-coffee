'use client';
// Converted from the Boneza design canvas (Contact.dc.html). Page logic is kept as designed.
import React, { Fragment } from 'react';
import { DCLogic, usePhone } from '@/lib/dc';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const CSS = `body{margin:0;background:#FBF8F3}
.bp *{box-sizing:border-box}
.bp a{color:inherit}
.bp .disp{font-family:'Hedvig Letters Serif',Georgia,serif;font-weight:400;letter-spacing:-0.035em;line-height:.95}
.bp .mono{font-family:Manrope,sans-serif;font-weight:700;font-size:11.5px;letter-spacing:.16em;text-transform:uppercase}
.bp .pill{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;font:600 15px 'DM Sans',sans-serif;text-decoration:none;cursor:pointer;border:0;transition:transform .35s cubic-bezier(.2,.8,.2,1),background .3s,color .3s}
.bp .pill:hover{transform:translateY(-2px)}
.bp a:focus-visible,.bp button:focus-visible,.bp input:focus-visible,.bp select:focus-visible,.bp textarea:focus-visible{outline:3px solid #AA7F54;outline-offset:3px}
.bp .sh-nav a:hover{color:#FBF8F3!important}
.bp .photo{transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.bp .ph-card:hover .photo{transform:scale(1.05)}
.bp .opt{transition:background .3s,color .3s,border-color .3s,transform .3s}
.bp .opt:hover{transform:translateY(-2px)}
.bp .bag-scale{transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.bp .bag-bob{animation:bzbob 3.4s ease-in-out infinite alternate}
@keyframes bzbob{from{transform:translateY(6px)}to{transform:translateY(-12px)}}
@media (prefers-reduced-motion: reduce){.bp *{transition:none!important;animation:none!important}}
@media (max-width:700px){
.bp .sh{border-radius:28px!important;padding:10px 10px 6px 14px!important}
.bp .sh-logo{height:48px!important;margin:-8px 0!important}
.bp .sh-nav{order:3;width:100%;overflow-x:auto;gap:20px!important;font-size:13.5px!important;padding:0 4px;scrollbar-width:none}
.bp .sf-cols{grid-template-columns:1fr 1fr!important;padding:0 20px!important}
.bp .sf-word{font-size:120px!important;height:90px!important}
.bp .wrap{padding-left:20px!important;padding-right:20px!important}
.bp .stack-m{grid-template-columns:1fr!important}
.bp .h-xl{font-size:60px!important}
.bp .h-l{font-size:44px!important}
.bp .sec{padding-top:64px!important;padding-bottom:64px!important}
.bp .stage{height:480px!important;position:relative!important;top:0!important}
.bp .stage-word{font-size:110px!important}
.bp .bag-img{height:380px!important}
.bp .grid4{grid-template-columns:1fr 1fr!important}
.bp .sizes{grid-template-columns:1fr!important}
}


.bp .field{display:block;width:100%;min-height:54px;padding:14px 18px;border-radius:16px;border:1.5px solid #D9D1C5;background:#fff;font:500 16px Manrope,sans-serif;color:#1A1A1A}
.bp textarea.field{min-height:150px;resize:vertical;line-height:1.55}
.bp .field:focus{border-color:#AA7F54;outline:none;box-shadow:0 0 0 3px rgba(170,127,84,.25)}
.bp .lbl{display:block;margin:0 0 8px;font:700 13.5px Manrope,sans-serif;color:#1A1A1A}
.bp .card-h{transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s}
.bp .card-h:hover{transform:translateY(-6px) rotateX(4deg);box-shadow:0 30px 50px -30px rgba(26,26,26,.45)}
.bp .rise{animation:bzrise 1s cubic-bezier(.2,.8,.2,1) both}
@keyframes bzrise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@media (max-width:700px){.bp .ct-line{font-size:30px!important}.bp .hero-h{font-size:64px!important}.bp .hero{min-height:560px!important}.bp .big-num{font-size:150px!important}.bp .pad-m{padding:28px!important}.bp .grid2{grid-template-columns:1fr!important}.bp .one-m{grid-template-columns:1fr!important}.bp .thumb-m{height:150px!important}}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div className="bp" style={{ background: "#FBF8F3", color: "#1A1A1A", fontFamily: "Manrope, system-ui, sans-serif" }}>
        {" "}
        <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 40px 0" }}>
          {" "}
          <SiteHeader active={"contact"} phone={v.phone} />
          {" "}
        </div>
        {" "}
        <main>
          {" "}
          <section ref={v.setHero} aria-labelledby="c-title" style={{ position: "relative", height: "2000px" }}>
            {" "}
            <div ref={v.setHStage} style={{ position: "sticky", top: "0", height: "800px", overflow: "hidden" }}>
              {" "}
              <div ref={v.setWin} style={{ position: "absolute", inset: "0", clipPath: "inset(40% 30% 8% 30% round 32px)", willChange: "clip-path" }}>
                {" "}
                <img ref={v.setWinImg} src="/images/bag-doorstep.jpg" alt="A Boneza bag and a takeaway cup on a doorstep in Kigali" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block", transform: "scale(1.25)", willChange: "transform" }} />
                {" "}
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(26,26,26,0) 35%, rgba(26,26,26,.72) 100%)" }}></div>
                {" "}
              </div>
              {" "}
              <div ref={v.setHead} style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", right: "max(40px, calc(50% - 600px))", top: "6%", textAlign: "center", willChange: "transform" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 14px", color: "#8A6A48" }}>
                  {"Contact"}
                </p>
                {" "}
                <h1 id="c-title" className="disp hero-h" style={{ margin: "0", fontSize: "176px", lineHeight: ".9" }}>
                  {"Get in touch"}
                </h1>
                {" "}
              </div>
              {" "}
              <div ref={v.setLine} style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", right: "max(40px, calc(50% - 600px))", bottom: "9%", color: "#FBF8F3", opacity: "0", visibility: "hidden" }}>
                {" "}
                <p className="disp ct-line" style={{ margin: "0", fontSize: "60px", lineHeight: "1.02", maxWidth: "860px" }}>
                  {"Orders, wholesale, export: call or message us on WhatsApp. Or write to us below."}
                </p>
                {" "}
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
                  {" "}
                  <a href="tel:+250788305492" className="pill" style={{ background: "#FBF8F3", color: "#1A1A1A" }}>
                    {"Call +250 788 305 492"}
                  </a>
                  {" "}
                  <a href="https://wa.me/250788305492" className="pill" style={{ background: "#AA7F54", color: "#1A1A1A" }}>
                    {"Open WhatsApp"}
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="wrap" aria-label="Ways to reach us" style={{ maxWidth: "1280px", margin: "0 auto", padding: "100px 40px 0" }}>
            {" "}
            <ul ref={v.setFan} className="grid4 one-m" style={{ listStyle: "none", padding: "0", margin: "0", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "18px", perspective: "1200px" }}>
              <li className="card-h" style={{ padding: "30px 26px", borderRadius: "28px", background: "#1A1A1A", color: "#FBF8F3", minHeight: "300px", display: "flex", flexDirection: "column" }}>
                {" "}
                <p className="mono" style={{ margin: "0", color: "#AA7F54" }}>
                  {"Call or WhatsApp"}
                </p>
                {" "}
                <p style={{ margin: "22px 0 0", fontSize: "18px", lineHeight: "1.9", fontWeight: "700" }}>
                  <a href="tel:+250788305492" style={{ textDecoration: "none" }}>
                    {"+250 788 305 492"}
                  </a>
                  <br />
                  <a href="tel:+250786399657" style={{ textDecoration: "none" }}>
                    {"+250 786 399 657"}
                  </a>
                </p>
                {" "}
                <a href="https://wa.me/250788305492" className="pill" style={{ marginTop: "auto", background: "#AA7F54", color: "#1A1A1A", minHeight: "46px", fontSize: "14px" }}>
                  {"Open WhatsApp"}
                </a>
                {" "}
              </li>
              <li className="card-h" style={{ padding: "30px 26px", borderRadius: "28px", background: "#F0E8DC", minHeight: "300px", display: "flex", flexDirection: "column" }}>
                {" "}
                <p className="mono" style={{ margin: "0", color: "#8A6A48" }}>
                  {"Email"}
                </p>
                {" "}
                <p style={{ margin: "22px 0 0", fontSize: "18px", fontWeight: "700", wordBreak: "break-word" }}>
                  <a href="mailto:info@bonezacoffee.com" style={{ textDecoration: "none" }}>
                    {"info@bonezacoffee.com"}
                  </a>
                </p>
                {" "}
                <a href="mailto:info@bonezacoffee.com" className="pill" style={{ marginTop: "auto", background: "#1A1A1A", color: "#FBF8F3", minHeight: "46px", fontSize: "14px" }}>
                  {"Write an email"}
                </a>
                {" "}
              </li>
              <li className="card-h" style={{ padding: "30px 26px", borderRadius: "28px", background: "#AA7F54", minHeight: "300px", display: "flex", flexDirection: "column" }}>
                {" "}
                <p className="mono" style={{ margin: "0" }}>
                  {"Shop & pick-up"}
                </p>
                {" "}
                <p className="disp" style={{ margin: "22px 0 0", fontSize: "30px", lineHeight: "1.1" }}>
                  {"KN 51 St, No. 11"}
                  <br />
                  {"Kigali"}
                </p>
                {" "}
                <p style={{ margin: "14px 0 0", fontSize: "14px", lineHeight: "1.5" }}>
                  {"Free pick-up of your order."}
                  <br />
                  {"[OPENING HOURS: TO CONFIRM WITH BONEZA]"}
                </p>
                {" "}
              </li>
              <li className="card-h" style={{ padding: "30px 26px", borderRadius: "28px", background: "#F0E8DC", minHeight: "300px", display: "flex", flexDirection: "column" }}>
                {" "}
                <p className="mono" style={{ margin: "0", color: "#8A6A48" }}>
                  {"Follow us"}
                </p>
                {" "}
                <p style={{ margin: "22px 0 0", fontSize: "18px", lineHeight: "2", fontWeight: "700" }}>
                  <a href="https://www.instagram.com/bonezacoffee/">
                    {"Instagram"}
                  </a>
                  <br />
                  <a href="https://www.linkedin.com/company/boneza-coffee/">
                    {"LinkedIn"}
                  </a>
                </p>
                {" "}
                <p style={{ margin: "auto 0 0", fontSize: "14px", color: "#6B5F55" }}>
                  {"@bonezacoffee"}
                </p>
                {" "}
              </li>
            </ul>
            {" "}
          </section>
          {" "}
          <section className="wrap sec" aria-labelledby="f-title" style={{ maxWidth: "1280px", margin: "0 auto", padding: "110px 40px 120px" }}>
            {" "}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0, .9fr) minmax(0, 1.1fr)", gap: "56px", alignItems: "start" }}>
              {" "}
              <div>
                {" "}
                <h2 id="f-title" className="disp h-l rv" style={{ margin: "0", fontSize: "80px" }}>
                  {"Send us a message"}
                </h2>
                {" "}
                <p className="rv" style={{ margin: "22px 0 0", fontSize: "17px", lineHeight: "1.65", color: "#4A4038" }}>
                  {"Questions about our coffee, your brew setup, an order or a visit: we read every message."}
                </p>
                {" "}
                <div className="ph-card" style={{ marginTop: "36px", borderRadius: "28px", overflow: "hidden", height: "300px" }}>
                  <img ref={v.setPhoto} className="photo" src="/images/bag-latte.jpg" alt="A Boneza bag beside a latte on a wooden table" style={{ width: "100%", height: "100%", transform: "scale(1.2)", objectFit: "cover", display: "block" }} />
                </div>
                {" "}
              </div>
              {" "}
              <div className="pad-m" style={{ padding: "44px", borderRadius: "32px", background: "#F0E8DC" }}>
                {" "}
                {v.sent ? (
                  <>
                    <div role="status" style={{ minHeight: "420px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      {" "}
                      <p className="disp" style={{ margin: "0", fontSize: "64px", color: "#AA7F54" }}>
                        {"Thank you"}{v.sentName}{"."}
                      </p>
                      {" "}
                      <p style={{ margin: "18px 0 0", fontSize: "18px", lineHeight: "1.6" }}>
                        {"Your message is with us. We'll reply to the email you gave."}
                      </p>
                      {" "}
                      <button type="button" onClick={v.reset} className="pill" style={{ alignSelf: "flex-start", marginTop: "28px", background: "#1A1A1A", color: "#FBF8F3" }}>
                        {"Send another message"}
                      </button>
                      {" "}
                    </div>
                  </>
                ) : null}
                {" "}
                {v.notSent ? (
                  <>
                    <form onSubmit={v.send} style={{ display: "grid", gap: "18px" }}>
                      {" "}
                      <label>
                        <span className="lbl">
                          {"Full name *"}
                        </span>
                        <input className="field" name="name" required={true} autoComplete="name" />
                      </label>
                      {" "}
                      <label>
                        <span className="lbl">
                          {"Email address *"}
                        </span>
                        <input className="field" name="email" type="email" required={true} autoComplete="email" />
                      </label>
                      {" "}
                      <label>
                        <span className="lbl">
                          {"Message *"}
                        </span>
                        <textarea className="field" name="message" required={true} placeholder="Tell us about your brew setup or inquiry..."></textarea>
                      </label>
                      {" "}
                      <button type="submit" className="pill" style={{ justifySelf: "start", background: "#1A1A1A", color: "#FBF8F3" }}>
                        {"Send an inquiry →"}
                      </button>
                      {" "}
                    </form>
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
        </main>
        {" "}
        <SiteFooter phone={v.phone} />
        {" "}
      </div>
      </>
    );
  }

  constructor(props) { super(props); this.state = { sent: false, name: '' }; }
  componentDidMount() {
    this.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.hs = 0; this.last = 0;
    const loop = (t) => { const dt = this.last ? Math.min(64, t - this.last) : 16; this.last = t; this.frame(dt); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  frame(dt) {
    const cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
    const ease = this.reduce ? 1 : 1 - Math.exp(-dt / 120), ih = window.innerHeight || 900;
    const sec = this.hero, st = this.hstage;
    if (sec && st && this.win) {
      const sh = ih > 1500 ? 900 : Math.max(560, Math.min(1000, ih));
      if (st.style.height !== sh + 'px') { st.style.height = sh + 'px'; sec.style.height = Math.round(sh * 2.4) + 'px'; }
      const narrow = (st.clientWidth || 1440) <= 700, r = sec.getBoundingClientRect();
      this.hs += (cl(-r.top / Math.max(1, r.height - sh)) - this.hs) * ease;
      const p = this.hs, o = sm(p / 0.62), k = 1 - o;
      const T = narrow ? 34 : 40, S = narrow ? 7 : 30, B = narrow ? 6 : 8;
      this.win.style.clipPath = 'inset(' + (T * k).toFixed(2) + '% ' + (S * k).toFixed(2) + '% ' + (B * k).toFixed(2) + '% ' + (S * k).toFixed(2) + '% round ' + (32 * k).toFixed(1) + 'px)';
      if (this.winImg) this.winImg.style.transform = 'scale(' + (1.25 - 0.2 * o).toFixed(4) + ')';
      if (this.head) { const h = sm(p / 0.45); this.head.style.transform = 'translateY(' + (-120 * h).toFixed(1) + 'px) scale(' + (1 - 0.15 * h).toFixed(4) + ')'; this.head.style.opacity = (1 - h).toFixed(3); }
      if (this.line) { const l = sm((p - 0.55) / 0.25); this.line.style.opacity = l.toFixed(3); this.line.style.transform = 'translateY(' + ((1 - l) * 50).toFixed(1) + 'px)'; this.line.style.visibility = l < 0.02 ? 'hidden' : 'visible'; }
    }
    if (this.fan) {
      const r = this.fan.getBoundingClientRect(), cs = this.fan.children;
      for (let j = 0; j < cs.length; j++) {
        const a = this.reduce ? 1 : sm((ih * 0.98 - r.top) / (ih * 0.4) - j * 0.14), el = cs[j];
        el.style.opacity = (0.05 + 0.95 * a).toFixed(3);
        el.style.transform = a > 0.995 ? '' : 'translateY(' + ((1 - a) * 110).toFixed(1) + 'px) rotateX(' + ((1 - a) * -28).toFixed(2) + 'deg)';
      }
    }
    if (this.photo) { const r = this.photo.parentNode.getBoundingClientRect(), d = (r.top + r.height / 2 - ih / 2) / ih; this.photo.style.transform = 'scale(1.2) translateY(' + (d * -9).toFixed(2) + '%)'; }
    if (!this.rvs && this.hero) { const root = this.hero.closest('.bp'); this.rvs = root ? Array.prototype.slice.call(root.querySelectorAll('.rv')) : []; }
    if (this.rvs) for (let j = 0; j < this.rvs.length; j++) {
      const el = this.rvs[j], r = el.getBoundingClientRect(), a = this.reduce ? 1 : sm((ih * 0.96 - r.top) / (ih * 0.3));
      el.style.opacity = (0.08 + 0.92 * a).toFixed(3);
      el.style.transform = 'translateY(' + ((1 - a) * 60).toFixed(1) + 'px)';
    }
  }
  renderVals() {
    return {
      phone: !!this.props.phone,
      sent: this.state.sent,
      notSent: !this.state.sent,
      sentName: this.state.name ? ', ' + this.state.name : '',
      send: (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        this.setState({ sent: true, name: String(f.get('name') || '').trim().split(' ')[0] });
      },
      reset: () => this.setState({ sent: false, name: '' }),
      setHero: (el) => { this.hero = el; }, setHStage: (el) => { this.hstage = el; }, setWin: (el) => { this.win = el; }, setWinImg: (el) => { this.winImg = el; },
      setHead: (el) => { this.head = el; }, setLine: (el) => { this.line = el; }, setFan: (el) => { this.fan = el; }, setPhoto: (el) => { this.photo = el; }
    };
  }
}

const DEFAULTS = {};

export default function Contact(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
