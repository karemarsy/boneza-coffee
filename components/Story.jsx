'use client';
// Converted from the Boneza design canvas (Story.dc.html). Page logic is kept as designed.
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
.bp .grid4{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.bp .sizes{grid-template-columns:1fr!important}
}
@media (max-width:420px){
.bp .grid4 > div{padding:20px 16px!important}
.bp .grid4 dd{font-size:27px!important}
}


.bp .field{display:block;width:100%;min-height:54px;padding:14px 18px;border-radius:16px;border:1.5px solid #D9D1C5;background:#fff;font:500 16px Manrope,sans-serif;color:#1A1A1A}
.bp textarea.field{min-height:150px;resize:vertical;line-height:1.55}
.bp .field:focus{border-color:#AA7F54;outline:none;box-shadow:0 0 0 3px rgba(170,127,84,.25)}
.bp .lbl{display:block;margin:0 0 8px;font:700 13.5px Manrope,sans-serif;color:#1A1A1A}
.bp .card-h{transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s}
.bp .card-h:hover{transform:translateY(-6px) rotateX(4deg);box-shadow:0 30px 50px -30px rgba(26,26,26,.45)}
.bp .rise{animation:bzrise 1s cubic-bezier(.2,.8,.2,1) both}
@keyframes bzrise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@media (max-width:700px){.bp .hero-h{font-size:64px!important}.bp .hero{min-height:560px!important}.bp .big-num{font-size:150px!important}.bp .pad-m{padding:28px!important}.bp .grid2{grid-template-columns:1fr!important}}


.bp .film .scene img{transform-origin:50% 50%}
.bp .film .scene + .scene{will-change:clip-path}
@media (max-width:700px){
.bp .film .cap{left:20px!important;right:20px!important;top:auto!important;bottom:84px!important;max-width:none!important;text-align:left!important}
.bp .film .cap-xl{font-size:74px!important}
.bp .film .cap-h{font-size:46px!important}
.bp .film .cap-m{font-size:22px!important}
.bp .film .cap-s{font-size:16px!important}
.bp .film .film-count{right:20px!important;bottom:28px!important}
}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div className="bp" style={{ background: "#FBF8F3", color: "#1A1A1A", fontFamily: "Manrope, system-ui, sans-serif" }}>
        {" "}
        <section ref={v.setSec} className="film" aria-label="Our story, from the hills of Boneza to your cup" style={{ position: "relative", height: "8010px", background: "#1A1A1A" }}>
          {" "}
          <div ref={v.setStage} style={{ position: "sticky", top: "0", height: "900px", overflow: "hidden", background: "#1A1A1A", color: "#FBF8F3" }}>
            {" "}
            <div ref={v.setScenes} aria-hidden="true" style={{ position: "absolute", inset: "0" }}>
              {" "}
              <div className="scene" style={{ position: "absolute", inset: "0" }}>
                <img src="/images/lake-kivu.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div className="scene" style={{ position: "absolute", inset: "0", clipPath: "circle(0 at 30% 55%)" }}>
                <img src="/images/hand-cherries.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div className="scene" style={{ position: "absolute", inset: "0", clipPath: "circle(0 at 25% 75%)" }}>
                <img src="/images/women-drying-beds.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div className="scene" style={{ position: "absolute", inset: "0", clipPath: "circle(0 at 70% 70%)" }}>
                <img src="/images/washing-station.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div className="scene" style={{ position: "absolute", inset: "0", clipPath: "circle(0 at 65% 50%)" }}>
                <img src="/images/bag-cherries-beans.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div className="scene" style={{ position: "absolute", inset: "0", clipPath: "circle(0 at 65% 60%)" }}>
                <img src="/images/bag-doorstep.jpg" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div ref={v.setShade} style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(26,26,26,.72) 0%, rgba(26,26,26,.1) 55%, rgba(26,26,26,0) 100%)" }}></div>
              {" "}
              <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(26,26,26,.55) 0%, rgba(26,26,26,0) 22%, rgba(26,26,26,0) 70%, rgba(26,26,26,.6) 100%)" }}></div>
              {" "}
            </div>
            {" "}
            <div className="wrap" style={{ position: "relative", zIndex: "6", maxWidth: "1280px", margin: "0 auto", padding: "20px 40px 0" }}>
              {" "}
              <SiteHeader active={"story"} phone={v.phone} />
              {" "}
            </div>
            {" "}
            <div ref={v.setCaps} className="caps" style={{ position: "absolute", inset: "0", zIndex: "4", pointerEvents: "none" }}>
              {" "}
              <div className="cap cap-l" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", bottom: "9vh", maxWidth: "900px" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 18px", color: "#E7CFA9" }}>
                  {"Our story · Boneza, Rutsiro, Rwanda"}
                </p>
                {" "}
                <h1 className="disp cap-xl" style={{ margin: "0", fontSize: "168px" }}>
                  {"Where it"}
                  <br />
                  {"begins"}
                </h1>
                {" "}
                <p className="cap-s" style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#EDE5DA" }}>
                  {"100% Red Bourbon, grown at 1,500–1,900 m above Lake Kivu."}
                </p>
                {" "}
              </div>
              {" "}
              <div className="cap cap-r" style={{ position: "absolute", right: "max(40px, calc(50% - 600px))", top: "50%", maxWidth: "600px", textAlign: "right", opacity: "0" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 16px", color: "#E7CFA9" }}>
                  {"01 · Pick"}
                </p>
                {" "}
                <h2 className="disp cap-h" style={{ margin: "0", fontSize: "104px" }}>
                  {"Picked by hand"}
                </h2>
                {" "}
                <p className="cap-s" style={{ margin: "20px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#EDE5DA" }}>
                  {"Only the ripe red cherries make it into the bag."}
                </p>
                {" "}
              </div>
              {" "}
              <div className="cap cap-r" style={{ position: "absolute", right: "max(40px, calc(50% - 600px))", top: "50%", maxWidth: "640px", textAlign: "right", opacity: "0" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 6px", color: "#E7CFA9" }}>
                  {"02 · The hands behind it"}
                </p>
                {" "}
                <p className="disp cap-xl" style={{ margin: "0", fontSize: "230px", lineHeight: ".9" }}>
                  {"90%"}
                </p>
                {" "}
                <p className="disp cap-m" style={{ margin: "10px 0 0", fontSize: "40px", lineHeight: "1.1" }}>
                  {"of our smallholder farmers and workers are women."}
                </p>
                {" "}
              </div>
              {" "}
              <div className="cap cap-l" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", top: "34%", maxWidth: "620px", opacity: "0" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 16px", color: "#E7CFA9" }}>
                  {"03 · Wash & dry"}
                </p>
                {" "}
                <h2 className="disp cap-h" style={{ margin: "0", fontSize: "104px" }}>
                  {"Washed at our own station"}
                </h2>
                {" "}
                <p className="cap-s" style={{ margin: "20px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#EDE5DA" }}>
                  {"From cherry to bean, dried in the lake air."}
                </p>
                {" "}
              </div>
              {" "}
              <div className="cap cap-l" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", top: "50%", maxWidth: "640px", opacity: "0" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 16px", color: "#E7CFA9" }}>
                  {"04 · Roast"}
                </p>
                {" "}
                <h2 className="disp cap-h" style={{ margin: "0", fontSize: "104px" }}>
                  {"Roasted by three generations"}
                </h2>
                {" "}
                <p className="cap-s" style={{ margin: "20px 0 0", fontSize: "20px", lineHeight: "1.5", color: "#EDE5DA" }}>
                  {"Grown, washed and roasted by the Kubwimana family."}
                </p>
                {" "}
              </div>
              {" "}
              <div className="cap cap-l" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", bottom: "10vh", maxWidth: "760px", opacity: "0" }}>
                {" "}
                <p className="mono" style={{ margin: "0 0 16px", color: "#E7CFA9" }}>
                  {"05 · Your cup"}
                </p>
                {" "}
                <h2 className="disp cap-h" style={{ margin: "0", fontSize: "104px" }}>
                  {"To your door in Kigali within 24 hours"}
                </h2>
                {" "}
                <div className="cap-cta" style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "30px" }}>
                  {" "}
                  <a href={v.shopHref} className="pill" style={{ background: "#AA7F54", color: "#1A1A1A" }}>
                    {"Shop the coffee →"}
                  </a>
                  {" "}
                  <a href={v.wholesaleHref} className="pill" style={{ background: "rgba(251,248,243,.14)", color: "#FBF8F3" }}>
                    {"Wholesale"}
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div aria-hidden="true" className="mono film-count" style={{ position: "absolute", zIndex: "5", right: "max(40px, calc(50% - 600px))", bottom: "32px", display: "flex", alignItems: "center", gap: "14px", color: "#FBF8F3" }}>
              {" "}
              <span ref={v.setCount}>
                {"01 / 06"}
              </span>
              {" "}
              <span style={{ position: "relative", display: "block", width: "120px", height: "2px", background: "rgba(251,248,243,.25)" }}>
                <span ref={v.setBar} style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "0", background: "#AA7F54" }}></span>
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <main>
          {" "}
          <section className="sec" aria-labelledby="pl-title" style={{ background: "#F0E8DC", padding: "110px 0" }}>
            {" "}
            <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
              {" "}
              <p className="mono" style={{ margin: "0 0 14px", color: "#8A6A48" }}>
                {"The place"}
              </p>
              {" "}
              <h2 id="pl-title" className="disp h-l" style={{ margin: "0", fontSize: "80px" }}>
                {"165 km from Kigali"}
              </h2>
              {" "}
              <div role="img" aria-label="Kigali to Boneza: about 165 kilometres west, to the shores of Lake Kivu" style={{ position: "relative", marginTop: "56px", height: "220px", borderRadius: "32px", background: "#FBF8F3", overflow: "hidden" }}>
                {" "}
                {/* The route runs from the Boneza dot to the Kigali dot (both 22px wide, 6% in from each side) and stays above the labels. */}
                <svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", top: "0", height: "100%", left: "calc(6% + 11px)", width: "calc(88% - 22px)", overflow: "visible" }}>
                  <path d="M0 74 C 250 94, 350 94, 500 79 S 750 45, 1000 72" fill="none" stroke="#AA7F54" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" vectorEffect="non-scaling-stroke"></path>
                </svg>
                {" "}
                <div style={{ position: "absolute", left: "6%", top: "50%", transform: "translateY(-50%)" }}>
                  {" "}
                  <span style={{ display: "block", width: "22px", height: "22px", borderRadius: "11px", background: "#1A1A1A", marginBottom: "12px" }}></span>
                  {" "}
                  <span className="disp" style={{ fontSize: "40px" }}>
                    {"Boneza"}
                  </span>
                  {" "}
                  <span className="mono" style={{ display: "block", marginTop: "6px", color: "#6B5F55" }}>
                    {"Lake Kivu · west"}
                  </span>
                  {" "}
                </div>
                {" "}
                <div style={{ position: "absolute", left: "50%", top: "22px", transform: "translateX(-50%)", padding: "8px 16px", borderRadius: "999px", background: "#AA7F54", color: "#1A1A1A" }} className="mono">
                  {"≈ 165 km"}
                </div>
                {" "}
                <div style={{ position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%)", textAlign: "right" }}>
                  {" "}
                  <span style={{ display: "inline-block", width: "22px", height: "22px", borderRadius: "11px", border: "3px solid #1A1A1A", marginBottom: "12px" }}></span>
                  {" "}
                  <span className="disp" style={{ display: "block", fontSize: "40px" }}>
                    {"Kigali"}
                  </span>
                  {" "}
                  <span className="mono" style={{ display: "block", marginTop: "6px", color: "#6B5F55" }}>
                    {"our shop · KN 51 St"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <dl className="grid4" style={{ margin: "28px 0 0", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "18px" }}>
                <div style={{ padding: "26px", borderRadius: "24px", background: "#FBF8F3" }}>
                  <dt className="mono" style={{ color: "#8A6A48" }}>
                    {"District"}
                  </dt>
                  <dd className="disp" style={{ margin: "10px 0 0", fontSize: "34px" }}>
                    {"Rutsiro"}
                  </dd>
                </div>
                <div style={{ padding: "26px", borderRadius: "24px", background: "#FBF8F3" }}>
                  <dt className="mono" style={{ color: "#8A6A48" }}>
                    {"Province"}
                  </dt>
                  <dd className="disp" style={{ margin: "10px 0 0", fontSize: "34px" }}>
                    {"Western"}
                  </dd>
                </div>
                <div style={{ padding: "26px", borderRadius: "24px", background: "#FBF8F3" }}>
                  <dt className="mono" style={{ color: "#8A6A48" }}>
                    {"Altitude"}
                  </dt>
                  <dd className="disp" style={{ margin: "10px 0 0", fontSize: "34px" }}>
                    {"1,500–1,900 m"}
                  </dd>
                </div>
                <div style={{ padding: "26px", borderRadius: "24px", background: "#FBF8F3" }}>
                  <dt className="mono" style={{ color: "#8A6A48" }}>
                    {"Variety"}
                  </dt>
                  <dd className="disp" style={{ margin: "10px 0 0", fontSize: "34px" }}>
                    {"Red Bourbon"}
                  </dd>
                </div>
              </dl>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="wrap sec" aria-labelledby="t-title" style={{ maxWidth: "1280px", margin: "0 auto", padding: "120px 40px" }}>
            {" "}
            <h2 id="t-title" className="disp h-l" style={{ margin: "0 0 48px", fontSize: "80px" }}>
              {"Growing together"}
            </h2>
            {" "}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "20px", perspective: "1200px" }}>
              {" "}
              <div className="card-h pad-m" style={{ padding: "48px", borderRadius: "32px", background: "#F0E8DC" }}>
                {" "}
                <p className="mono" style={{ margin: "0", color: "#8A6A48" }}>
                  {"Then"}
                </p>
                {" "}
                <p className="disp" style={{ margin: "18px 0 0", fontSize: "38px", lineHeight: "1.12" }}>
                  {"Twenty-five years ago, running water and education were hard to reach here."}
                </p>
                {" "}
              </div>
              {" "}
              <div className="card-h pad-m" style={{ padding: "48px", borderRadius: "32px", background: "#1A1A1A", color: "#FBF8F3" }}>
                {" "}
                <p className="mono" style={{ margin: "0", color: "#AA7F54" }}>
                  {"Today"}
                </p>
                {" "}
                <p className="disp" style={{ margin: "18px 0 0", fontSize: "38px", lineHeight: "1.12" }}>
                  {"Today, the community looks to a brighter future, and we are proud to grow alongside it."}
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sec" aria-labelledby="f-title" style={{ padding: "0 0 120px" }}>
            {" "}
            <div className="wrap stack-m" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "56px", alignItems: "center" }}>
              {" "}
              <div style={{ borderRadius: "32px", overflow: "hidden", height: "600px" }} className="ph-card">
                <img className="photo" src="/images/bag-cherries-beans.jpg" alt="The Boneza bag beside ripe cherries, beans and a cup" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              {" "}
              <div>
                {" "}
                <p className="mono" style={{ margin: "0 0 14px", color: "#8A6A48" }}>
                  {"The family"}
                </p>
                {" "}
                <h2 id="f-title" className="disp h-l" style={{ margin: "0", fontSize: "72px" }}>
                  {"Three generations of the Kubwimana family"}
                </h2>
                {" "}
                <p style={{ margin: "24px 0 0", fontSize: "18px", lineHeight: "1.7", color: "#4A4038" }}>
                  {"For decades the family has grown coffee in Boneza. We don't only harvest here: we process it here too, from cherry to bean, at our own washing station, and roast it ourselves."}
                </p>
                {" "}
                <p style={{ margin: "22px 0 0", padding: "14px 16px", borderRadius: "14px", background: "#F0E8DC", fontSize: "14px", color: "#5A4A3A" }}>
                  {"[FAMILY PHOTO, NAMES AND QUOTE: TO CONFIRM WITH BONEZA]"}
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="wrap sec" aria-labelledby="cta-title" style={{ maxWidth: "1280px", margin: "0 auto", padding: "120px 40px", textAlign: "center" }}>
            {" "}
            <h2 id="cta-title" className="disp h-xl" style={{ margin: "0", fontSize: "120px" }}>
              {"Taste Boneza"}
            </h2>
            {" "}
            <p style={{ margin: "18px auto 0", fontSize: "18px", color: "#4A4038", maxWidth: "520px" }}>
              {"From the hills of Boneza to your cup. Delivered in Kigali within 24 hours."}
            </p>
            {" "}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "34px" }}>
              {" "}
              <a href={v.shopHref} className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3" }}>
                {"Shop the coffee →"}
              </a>
              {" "}
              <a href={v.wholesaleHref} className="pill" style={{ background: "#F0E8DC", color: "#1A1A1A" }}>
                {"Wholesale"}
              </a>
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

  componentDidMount() {
    this.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let last = performance.now();
    const loop = (now) => { const dt = Math.min(100, now - last); last = now; this.frame(dt); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  frame(dt) {
    const sec = this.sec, st = this.stage; if (!sec || !st || !this.scenes || !this.caps) return;
    const ih = window.innerHeight || 900, sh = ih > 1500 ? 900 : Math.max(560, Math.min(1000, ih));
    if (st.style.height !== sh + 'px') { st.style.height = sh + 'px'; sec.style.height = Math.round(sh * 8.9) + 'px'; }
    const H = sh, W = st.clientWidth || 1280, r = sec.getBoundingClientRect();
    const goal = Math.max(0, -r.top) / H;
    if (this.s == null || this.reduce) this.s = goal; else this.s += (goal - this.s) * (1 - Math.exp(-dt / 120));
    if (r.bottom < -50 || r.top > H + 50) return;
    const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const N = 6, L = 1.5, f = Math.min(N - 1, this.s / L), i = Math.min(N - 1, Math.floor(f)), u = f - i;
    // hold the scene while its words are read, then open the next one in a circle
    const k = i >= N - 1 ? 0 : sm((u - 0.5) / 0.5);
    const full = Math.hypot(W, H), narrow = W <= 700;
    const C = [[50, 50], [30, 55], [25, 75], [70, 70], [65, 50], [65, 60]];
    const scenes = this.scenes.querySelectorAll('.scene');
    scenes.forEach((el, j) => {
      const clip = j <= i ? 'none' : (j === i + 1 ? 'circle(' + (k * full).toFixed(1) + 'px at ' + C[j][0] + '% ' + C[j][1] + '%)' : 'circle(0px at 50% 50%)');
      if (el.style.clipPath !== clip) el.style.clipPath = clip;
      const vis = j < i ? 'hidden' : 'visible'; if (el.style.visibility !== vis) el.style.visibility = vis;
      const loc = Math.min(2, Math.max(0, f - j + 1)), img = el.firstElementChild;
      if (img && j >= i - 1 && j <= i + 1) img.style.transform = 'scale(' + (1.24 - 0.14 * sm(loc / 2)).toFixed(4) + ') translate3d(' + ((C[j][0] - 50) * -0.06 * loc).toFixed(2) + '%,0,0)';
    });
    const caps = this.caps.children;
    for (let j = 0; j < caps.length; j++) {
      const el = caps[j], a = (j === 0 ? 1 : sm((f - (j - 0.25)) / 0.3)) * (j === caps.length - 1 ? 1 : 1 - sm((f - (j + 0.62)) / 0.18));
      const mid = !narrow && el.style.top === '50%';
      el.style.opacity = a.toFixed(3);
      el.style.transform = 'translateY(calc(' + (mid ? '-50%' : '0px') + ' + ' + ((1 - a) * 40).toFixed(1) + 'px))';
      el.style.filter = a > 0.98 ? 'none' : 'blur(' + ((1 - a) * 8).toFixed(1) + 'px)';
      el.style.visibility = a < 0.01 ? 'hidden' : 'visible';
      el.style.pointerEvents = a > 0.5 ? 'auto' : 'none';
    }
    const cur = Math.min(N - 1, Math.round(f));
    if (this.shade) { const right = caps[cur] && caps[cur].classList.contains('cap-r'); const tr = right && !narrow ? 'scaleX(-1)' : 'none'; if (this.shade.style.transform !== tr) this.shade.style.transform = tr; }
    if (this.count) { const txt = '0' + (cur + 1) + ' / 0' + N; if (this.count.textContent !== txt) this.count.textContent = txt; }
    if (this.bar) this.bar.style.width = (f / (N - 1) * 100).toFixed(2) + '%';
  }
  renderVals() {
    const P = !!this.props.phone;
    const L = (d, p) => (P ? p : d);
    return {
      phone: P,
      shopHref: L('/shop', '/shop'),
      wholesaleHref: L('/wholesale', '/wholesale'),
      setSec: (el) => { this.sec = el; }, setStage: (el) => { this.stage = el; }, setScenes: (el) => { this.scenes = el; },
      setCaps: (el) => { this.caps = el; }, setShade: (el) => { this.shade = el; }, setCount: (el) => { this.count = el; }, setBar: (el) => { this.bar = el; }
    };
  }
}

const DEFAULTS = {};

export default function Story(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
