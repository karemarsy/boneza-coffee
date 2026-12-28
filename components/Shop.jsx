'use client';
// Converted from the Boneza design canvas (Shop.dc.html). Page logic is kept as designed.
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
.bp .cf-head{top:28px!important}
.bp .cf-h{font-size:44px!important}
.bp .cf-lead{display:none!important}
.bp .cf-num{font-size:64px!important}
.bp .cf-cap{font-size:26px!important}
.bp .cf-txt{padding:22px!important}
}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div className="bp" style={{ background: "#FBF8F3", color: "#1A1A1A", fontFamily: "Manrope, system-ui, sans-serif" }}>
        {" "}
        <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 40px 0" }}>
          {" "}
          <SiteHeader active={"shop"} phone={v.phone} count={v.qty} />
          {" "}
        </div>
        {" "}
        <main>
          {" "}
          <section ref={v.setHero} className="wrap sec" aria-labelledby="p-title" style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 40px 100px" }}>
            {" "}
            <p className="mono" style={{ margin: "0 0 28px", color: "#7A6650" }}>
              <a href={v.homeHref} style={{ textDecoration: "none" }}>
                {"Home"}
              </a>
              {" · Shop · Rwandan coffee"}
            </p>
            {" "}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1fr)", gap: "56px", alignItems: "start" }}>
              {" "}
              <div ref={v.setStage} onPointerMove={v.tilt} onPointerLeave={v.untilt} className="stage" style={{ position: "sticky", top: "24px", height: "720px", borderRadius: "36px", background: "#AA7F54", overflow: "hidden", perspective: "1200px" }}>
                {" "}
                <div ref={v.setWord} aria-hidden="true" className="disp stage-word" style={{ position: "absolute", left: "0", right: "0", top: "50%", transform: "translateY(-50%)", textAlign: "center", fontSize: "210px", lineHeight: ".86", color: "#C49B70", whiteSpace: "nowrap" }}>
                  {"Red"}
                  <br />
                  {"Bourbon"}
                </div>
                {" "}
                <p className="mono" style={{ position: "absolute", left: "28px", top: "26px", margin: "0", color: "#1A1A1A" }}>
                  {"Boneza · Rutsiro · Rwanda"}
                </p>
                {" "}
                <p className="mono" style={{ position: "absolute", right: "28px", top: "26px", margin: "0", color: "#1A1A1A" }}>
                  {v.sizeLabel}
                </p>
                {" "}
                <div style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {" "}
                  <div className="bag-scale" style={{ transform: `scale(${v.bagScale})` }}>
                    {" "}
                    <div ref={v.setDrift} style={{ willChange: "transform" }}>
                      {" "}
                      <div className="bag-bob">
                        {" "}
                        <div ref={v.setTiltEl} style={{ transition: "transform .5s cubic-bezier(.2,.8,.2,1)", transformStyle: "preserve-3d" }}>
                          {" "}
                          <img className="bag-img" src="/images/bag.png" alt="The Boneza Coffee bag: black pouch with the orange label, single origin, 100% Arabica" style={{ display: "block", height: "560px", width: "auto", filter: "drop-shadow(0 40px 40px rgba(26,26,26,0.35))" }} />
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <p style={{ position: "absolute", left: "28px", bottom: "24px", margin: "0", fontSize: "13px", color: "#1A1A1A" }}>
                  {"Move over the bag to turn it."}
                </p>
                {" "}
              </div>
              {" "}
              <div>
                {" "}
                <p className="mono" style={{ margin: "0 0 16px", color: "#8A6A48" }}>
                  {"Single origin · 100% Arabica"}
                </p>
                {" "}
                <h1 id="p-title" className="disp h-xl" style={{ margin: "0", fontSize: "92px" }}>
                  {"Boneza coffee"}
                  <br />
                  <span style={{ color: "#AA7F54" }}>
                    {"Red Bourbon"}
                  </span>
                </h1>
                {" "}
                <p style={{ margin: "24px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#4A4038", maxWidth: "520px" }}>
                  {"100% Red Bourbon Arabica from Boneza, on the shores of Lake Kivu. Grown, washed and roasted by the Kubwimana family."}
                </p>
                {" "}
                <p className="disp" aria-live="polite" style={{ margin: "30px 0 0", fontSize: "56px" }}>
                  {v.total}
                </p>
                {" "}
                <p style={{ margin: "6px 0 0", fontSize: "14px", color: "#6B5F55" }}>
                  {v.unitLine}
                </p>
                {" "}
                <fieldset style={{ border: "0", padding: "0", margin: "34px 0 0" }}>
                  {" "}
                  <legend className="mono" style={{ padding: "0", marginBottom: "12px", color: "#1A1A1A" }}>
                    {"Size"}
                  </legend>
                  {" "}
                  <div className="sizes" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px" }}>
                    {" "}
                    {(v.sizes || []).map((s, s$i) => (
                      <Fragment key={s$i}>
                        <button type="button" className="opt" onClick={s.pick} aria-pressed={s.pressed} style={{ textAlign: "left", cursor: "pointer", padding: "16px 18px", borderRadius: "18px", border: `1.5px solid ${s.border}`, background: s.bg, color: s.fg, fontFamily: "Manrope, sans-serif", minHeight: "84px" }}>
                          {" "}
                          <span style={{ display: "block", font: "400 30px 'Hedvig Letters Serif', Georgia, serif", letterSpacing: "-0.02em" }}>
                            {s.size}
                          </span>
                          {" "}
                          <span style={{ display: "block", marginTop: "4px", fontSize: "13px", fontWeight: "600" }}>
                            {s.price}{" · "}{s.note}
                          </span>
                          {" "}
                        </button>
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </fieldset>
                {" "}
                <fieldset style={{ border: "0", padding: "0", margin: "26px 0 0" }}>
                  {" "}
                  <legend className="mono" style={{ padding: "0", marginBottom: "12px", color: "#1A1A1A" }}>
                    {"How often"}
                  </legend>
                  {" "}
                  <div className="sizes" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                    {" "}
                    {(v.modes || []).map((m, m$i) => (
                      <Fragment key={m$i}>
                        <button type="button" className="opt" onClick={m.pick} aria-pressed={m.pressed} style={{ textAlign: "left", cursor: "pointer", padding: "16px 18px", borderRadius: "18px", border: `1.5px solid ${m.border}`, background: m.bg, color: m.fg, fontFamily: "Manrope, sans-serif", minHeight: "84px" }}>
                          {" "}
                          <span style={{ display: "block", fontSize: "16px", fontWeight: "700" }}>
                            {m.title}
                          </span>
                          {" "}
                          <span style={{ display: "block", marginTop: "4px", fontSize: "13px", lineHeight: "1.45" }}>
                            {m.note}
                          </span>
                          {" "}
                        </button>
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </fieldset>
                {" "}
                <p style={{ margin: "18px 0 0", padding: "14px 16px", borderRadius: "14px", background: "#F0E8DC", fontSize: "14px", color: "#5A4A3A" }}>
                  {"Grind: [WHOLE BEAN OR GROUND OPTIONS: TO CONFIRM WITH BONEZA]"}
                </p>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", marginTop: "28px" }}>
                  {" "}
                  <div role="group" aria-label="Quantity" style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "4px", borderRadius: "999px", border: "1.5px solid #D9D1C5", background: "#fff" }}>
                    {" "}
                    <button type="button" onClick={v.dec} aria-label="One bag fewer" style={{ width: "44px", height: "44px", borderRadius: "22px", border: "0", background: "#F0E8DC", font: "600 20px Manrope, sans-serif", cursor: "pointer", color: "#1A1A1A" }}>
                      {"−"}
                    </button>
                    {" "}
                    <span aria-live="polite" style={{ minWidth: "36px", textAlign: "center", fontWeight: "700", fontSize: "17px" }}>
                      {v.qty}
                    </span>
                    {" "}
                    <button type="button" onClick={v.inc} aria-label="One bag more" style={{ width: "44px", height: "44px", borderRadius: "22px", border: "0", background: "#F0E8DC", font: "600 20px Manrope, sans-serif", cursor: "pointer", color: "#1A1A1A" }}>
                      {"+"}
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <a href={v.cartHref} onClick={v.addToBag} className="pill" style={{ flex: "1 1 240px", background: "#1A1A1A", color: "#FBF8F3", minHeight: "56px", fontSize: "16px" }}>
                    <span>
                      {v.addLabel}
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
                <ul style={{ listStyle: "none", padding: "0", margin: "28px 0 0", display: "grid", gap: "10px", fontSize: "14.5px", color: "#4A4038" }}>
                  <li style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#AA7F54" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 7h11v9H3z"></path>
                      <path d="M14 10h4l3 3v3h-7z"></path>
                      <circle cx="7" cy="18" r="1.8"></circle>
                      <circle cx="17" cy="18" r="1.8"></circle>
                    </svg>
                    {"Kigali: delivered within 24 hours"}
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#AA7F54" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path>
                      <circle cx="12" cy="10" r="2.5"></circle>
                    </svg>
                    {"Free pick-up at KN 51 St, No. 11, Kigali"}
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#AA7F54" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="6" width="18" height="13" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>
                    {"Pay with MTN MoMo, Airtel Money, Visa or Mastercard"}
                  </li>
                </ul>
                {" "}
                <div style={{ marginTop: "40px", borderTop: "1.5px solid #E4DBCE" }}>
                  {" "}
                  <h2 className="mono" style={{ margin: "26px 0 14px", color: "#1A1A1A" }}>
                    {"Origin"}
                  </h2>
                  {" "}
                  <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "140px 1fr", rowGap: "12px", fontSize: "15px" }}>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Country"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"Rwanda"}
                    </dd>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Region"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"Western Province"}
                    </dd>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Area"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"Boneza, Lake Kivu"}
                    </dd>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Altitude"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"1,500–1,900 m"}
                    </dd>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Variety"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"Red Bourbon"}
                    </dd>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Process"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"Fully washed"}
                    </dd>
                    <dt style={{ color: "#6B5F55" }}>
                      {"Tasting notes"}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "600" }}>
                      {"[TASTING NOTES: TO CONFIRM WITH BONEZA]"}
                    </dd>
                  </dl>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sec" aria-labelledby="d-title" style={{ background: "#1A1A1A", color: "#FBF8F3", padding: "110px 0" }}>
            {" "}
            <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
              {" "}
              <p className="mono" style={{ margin: "0 0 14px", color: "#AA7F54" }}>
                {"Payment and delivery"}
              </p>
              {" "}
              <h2 id="d-title" className="disp h-l rv" style={{ margin: "0", fontSize: "76px", maxWidth: "900px" }}>
                {"Pay your way. Get it fast."}
              </h2>
              {" "}
              <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", marginTop: "54px" }}>
                {" "}
                <div className="rv" style={{ padding: "34px", borderRadius: "28px", background: "#262321" }}>
                  {" "}
                  <p className="disp" style={{ margin: "0", fontSize: "44px", color: "#AA7F54" }}>
                    {"Kigali"}
                  </p>
                  {" "}
                  <p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#CFC9C0" }}>
                    {"Delivered to your door within 24 hours."}
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="rv" style={{ padding: "34px", borderRadius: "28px", background: "#262321" }}>
                  {" "}
                  <p className="disp" style={{ margin: "0", fontSize: "44px", color: "#AA7F54" }}>
                    {"Rest of Rwanda"}
                  </p>
                  {" "}
                  <p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#CFC9C0" }}>
                    {"[DELIVERY DAYS AND COST: TO CONFIRM WITH BONEZA]"}
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="rv" style={{ padding: "34px", borderRadius: "28px", background: "#262321" }}>
                  {" "}
                  <p className="disp" style={{ margin: "0", fontSize: "44px", color: "#AA7F54" }}>
                    {"Pick up"}
                  </p>
                  {" "}
                  <p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#CFC9C0" }}>
                    {"Free, from our shop at KN 51 St, No. 11, Kigali."}
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "30px 0 0", fontSize: "15px", color: "#CFC9C0" }}>
                {"MTN MoMo · Airtel Money · Visa · Mastercard"}
              </p>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section ref={v.setFilm} aria-labelledby="c-title" style={{ position: "relative", height: "3600px", background: "#1A1A1A", color: "#FBF8F3" }}>
            {" "}
            <div ref={v.setFStage} style={{ position: "sticky", top: "0", height: "800px", overflow: "hidden" }}>
              {" "}
              <div className="cf-head" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", right: "max(40px, calc(50% - 600px))", top: "56px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "40px" }}>
                {" "}
                <div>
                  {" "}
                  <p className="mono" style={{ margin: "0 0 12px", color: "#AA7F54" }}>
                    {"The journey of your bag"}
                  </p>
                  {" "}
                  <h2 id="c-title" className="disp cf-h" style={{ margin: "0", fontSize: "76px", lineHeight: ".95" }}>
                    {"From crop to cup"}
                  </h2>
                  {" "}
                </div>
                {" "}
                <p className="cf-lead" style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#CFC9C0", maxWidth: "400px" }}>
                  {"We don't only harvest in Boneza: we process it there too, from cherry to bean, at our own washing station."}
                </p>
                {" "}
              </div>
              {" "}
              <ol ref={v.setTrack} style={{ listStyle: "none", margin: "0", padding: "0 0 0 max(40px, calc(50% - 600px))", position: "absolute", left: "0", top: "210px", bottom: "84px", display: "flex", gap: "28px", willChange: "transform" }}>
                <li className="cf-p" style={{ position: "relative", flex: "0 0 auto", width: "900px", height: "100%", borderRadius: "28px", overflow: "hidden", background: "#262321" }}>
                  {" "}
                  <img src="/images/lake-kivu.jpg" alt="Lake Kivu seen from the hills of Boneza" style={{ position: "absolute", top: "0", left: "-8%", width: "116%", height: "100%", objectFit: "cover", display: "block", willChange: "transform" }} />
                  {" "}
                  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(26,26,26,0) 40%, rgba(26,26,26,.78) 100%)" }}></div>
                  {" "}
                  <div className="cf-txt" style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "36px 40px" }}>
                    {" "}
                    <p className="disp cf-num" style={{ margin: "0", fontSize: "120px", lineHeight: ".9", color: "#E7CFA9" }}>
                      {"01"}
                    </p>
                    {" "}
                    <p className="disp cf-cap" style={{ margin: "10px 0 0", fontSize: "44px", lineHeight: "1.05", maxWidth: "640px" }}>
                      {"Grown on the hills above Lake Kivu"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                <li className="cf-p" style={{ position: "relative", flex: "0 0 auto", width: "900px", height: "100%", borderRadius: "28px", overflow: "hidden", background: "#262321" }}>
                  {" "}
                  <img src="/images/hand-cherries.jpg" alt="A hand holding freshly picked red coffee cherries" style={{ position: "absolute", top: "0", left: "-8%", width: "116%", height: "100%", objectFit: "cover", display: "block", willChange: "transform" }} />
                  {" "}
                  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(26,26,26,0) 40%, rgba(26,26,26,.78) 100%)" }}></div>
                  {" "}
                  <div className="cf-txt" style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "36px 40px" }}>
                    {" "}
                    <p className="disp cf-num" style={{ margin: "0", fontSize: "120px", lineHeight: ".9", color: "#E7CFA9" }}>
                      {"02"}
                    </p>
                    {" "}
                    <p className="disp cf-cap" style={{ margin: "10px 0 0", fontSize: "44px", lineHeight: "1.05", maxWidth: "640px" }}>
                      {"Hand-picked by local farmers, 90% of them women"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                <li className="cf-p" style={{ position: "relative", flex: "0 0 auto", width: "900px", height: "100%", borderRadius: "28px", overflow: "hidden", background: "#262321" }}>
                  {" "}
                  <img src="/images/washing-station.jpg" alt="Drying beds above Lake Kivu" style={{ position: "absolute", top: "0", left: "-8%", width: "116%", height: "100%", objectFit: "cover", display: "block", willChange: "transform" }} />
                  {" "}
                  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(26,26,26,0) 40%, rgba(26,26,26,.78) 100%)" }}></div>
                  {" "}
                  <div className="cf-txt" style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "36px 40px" }}>
                    {" "}
                    <p className="disp cf-num" style={{ margin: "0", fontSize: "120px", lineHeight: ".9", color: "#E7CFA9" }}>
                      {"03"}
                    </p>
                    {" "}
                    <p className="disp cf-cap" style={{ margin: "10px 0 0", fontSize: "44px", lineHeight: "1.05", maxWidth: "640px" }}>
                      {"Washed and dried at our station"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                <li className="cf-p" style={{ position: "relative", flex: "0 0 auto", width: "900px", height: "100%", borderRadius: "28px", overflow: "hidden", background: "#262321" }}>
                  {" "}
                  <img src="/images/bag-latte.jpg" alt="A Boneza bag beside a latte on a wooden table" style={{ position: "absolute", top: "0", left: "-8%", width: "116%", height: "100%", objectFit: "cover", display: "block", willChange: "transform" }} />
                  {" "}
                  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(26,26,26,0) 40%, rgba(26,26,26,.78) 100%)" }}></div>
                  {" "}
                  <div className="cf-txt" style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "36px 40px" }}>
                    {" "}
                    <p className="disp cf-num" style={{ margin: "0", fontSize: "120px", lineHeight: ".9", color: "#E7CFA9" }}>
                      {"04"}
                    </p>
                    {" "}
                    <p className="disp cf-cap" style={{ margin: "10px 0 0", fontSize: "44px", lineHeight: "1.05", maxWidth: "640px" }}>
                      {"Roasted, packed and sent to you"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
              </ol>
              {" "}
              <p ref={v.setFCount} className="mono" aria-hidden="true" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", bottom: "34px", margin: "0", color: "#CFC9C0" }}>
                {"01 / 04"}
              </p>
              {" "}
              <div aria-hidden="true" style={{ position: "absolute", left: "max(160px, calc(50% - 480px))", right: "max(40px, calc(50% - 600px))", bottom: "40px", height: "2px", background: "rgba(251,248,243,.18)" }}>
                <div ref={v.setFBar} style={{ height: "100%", width: "25%", background: "#AA7F54" }}></div>
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sec" aria-labelledby="w-title" style={{ padding: "0 0 110px" }}>
            {" "}
            <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
              {" "}
              <div className="stack-m rv" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)", gap: "30px", alignItems: "center", padding: "52px", borderRadius: "36px", background: "#A3825D", color: "#1A1A1A" }}>
                {" "}
                <div>
                  {" "}
                  <p className="mono" style={{ margin: "0 0 12px" }}>
                    {"Wholesale"}
                  </p>
                  {" "}
                  <h2 id="w-title" className="disp h-l" style={{ margin: "0", fontSize: "58px" }}>
                    {"For cafés, hotels and offices"}
                  </h2>
                  {" "}
                  <p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.6" }}>
                    {"Bulk prices from 10 kg, regular delivery and help setting up."}
                  </p>
                  {" "}
                </div>
                {" "}
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={v.wholesaleHref} className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3" }}>
                    {"Request a quotation →"}
                  </a>
                </div>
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

  constructor(props) {
    super(props);
    const b = this.readLink() || this.loadBag();
    this.state = { size: b && b.size >= 0 && b.size <= 2 ? b.size : 1, qty: b && b.qty > 0 ? b.qty : 1, mode: b && b.mode === 'sub' ? 'sub' : 'once' };
  }
  loadBag() { try { return JSON.parse(window.localStorage.getItem('boneza-bag') || 'null'); } catch (e) { return null; } }
  saveBag(o) { try { window.localStorage.setItem('boneza-bag', JSON.stringify(o)); } catch (e) {} }
  readLink() {
    try {
      const m = String(window.location.search + window.location.hash).match(/bag=(\d)-(\d+)-(once|sub)/);
      return m ? { size: +m[1], qty: +m[2], mode: m[3] } : null;
    } catch (e) { return null; }
  }
  componentDidMount() {
    this.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.fs = 0; this.hs = 0; this.last = 0;
    const loop = (t) => { const dt = this.last ? Math.min(64, t - this.last) : 16; this.last = t; this.frame(dt); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  frame(dt) {
    const cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
    const ease = this.reduce ? 1 : 1 - Math.exp(-dt / 120), ih = window.innerHeight || 900;
    if (this.hero && this.word && this.drift) {
      const r = this.hero.getBoundingClientRect(), g = cl(-r.top / Math.max(1, r.height - ih * 0.6));
      this.hs += (g - this.hs) * ease; const p = this.hs;
      this.word.style.transform = 'translate(' + (18 - 36 * p).toFixed(2) + '%, -50%)';
      this.drift.style.transform = 'translateY(' + (-36 * p).toFixed(1) + 'px) rotate(' + (-7 + 14 * sm(p)).toFixed(2) + 'deg)';
    }
    const sec = this.film, st = this.fstage, tr = this.track;
    if (sec && st && tr) {
      const sh = ih > 1500 ? 900 : Math.max(560, Math.min(1000, ih));
      if (st.style.height !== sh + 'px') { st.style.height = sh + 'px'; sec.style.height = Math.round(sh * 4.4) + 'px'; }
      const W = st.clientWidth || 1440, narrow = W <= 700, pw = Math.round(narrow ? W * 0.84 : Math.min(980, W * 0.62)), gap = narrow ? 14 : 28;
      const ps = tr.children;
      if (this.pw !== pw) { this.pw = pw; for (let j = 0; j < ps.length; j++) ps[j].style.width = pw + 'px'; tr.style.gap = gap + 'px'; tr.style.top = (narrow ? 150 : 210) + 'px'; }
      const r = sec.getBoundingClientRect(), H = Math.max(1, r.height - sh);
      this.fs += (cl(-r.top / H) - this.fs) * ease;
      const n = ps.length, x = this.fs * (n - 1), i = Math.min(n - 2, Math.floor(x)), u = x - i;
      const pos = i + sm((u - 0.22) / 0.56);
      const lead = narrow ? (W - pw) / 2 : Math.max(40, W / 2 - 600);
      tr.style.paddingLeft = lead + 'px';
      tr.style.transform = 'translate3d(' + (-pos * (pw + gap)).toFixed(1) + 'px,0,0)';
      for (let j = 0; j < n; j++) {
        const d = j - pos, ad = Math.min(1, Math.abs(d)), el = ps[j];
        el.style.transform = 'scale(' + (1 - 0.08 * ad).toFixed(4) + ')';
        el.style.opacity = (1 - 0.45 * ad).toFixed(3);
        const im = el.firstElementChild; if (im) im.style.transform = 'translate3d(' + (d * -6).toFixed(2) + '%,0,0)';
      }
      const cur = Math.round(pos);
      if (this.fcount) { const t = '0' + (cur + 1) + ' / 0' + n; if (this.fcount.textContent !== t) this.fcount.textContent = t; }
      if (this.fbar) this.fbar.style.width = ((pos + 1) / n * 100).toFixed(2) + '%';
    }
    if (!this.rvs && this.hero) this.rvs = this.hero.closest('.bp') ? Array.prototype.slice.call(this.hero.closest('.bp').querySelectorAll('.rv')) : [];
    if (this.rvs) for (let j = 0; j < this.rvs.length; j++) {
      const el = this.rvs[j], r = el.getBoundingClientRect(), a = this.reduce ? 1 : sm((ih * 0.96 - r.top) / (ih * 0.3));
      el.style.opacity = (0.08 + 0.92 * a).toFixed(3);
      el.style.transform = 'translateY(' + ((1 - a) * 70).toFixed(1) + 'px)';
    }
  }
  componentDidUpdate() { this.saveBag({ size: this.state.size, qty: this.state.qty, mode: this.state.mode }); }
  money(n) { return 'RWF ' + n.toLocaleString('en-US'); }
  renderVals() {
    const P = !!this.props.phone;
    const L = (d, p) => (P ? p : d);
    const S = [
      { size: '250 g', p: 6000, note: 'a first taste', scale: 0.74 },
      { size: '500 g', p: 12000, note: 'the home bag', scale: 0.87 },
      { size: '1 kg', p: 24000, note: 'office & café', scale: 1 }
    ];
    const cur = S[this.state.size], sub = this.state.mode === 'sub';
    const on = (k) => ({ bg: k ? '#1A1A1A' : '#FFFFFF', fg: k ? '#FBF8F3' : '#1A1A1A', border: k ? '#1A1A1A' : '#D9D1C5', pressed: !!k });
    return {
      phone: P,
      homeHref: L('/', '/'),
      cartHref: L('/bag', '/bag') + '?bag=' + this.state.size + '-' + this.state.qty + '-' + this.state.mode,
      wholesaleHref: L('/wholesale', '/wholesale'),
      qty: this.state.qty,
      addLabel: 'Add to bag · ' + this.money(cur.p * this.state.qty),
      bagScale: cur.scale,
      sizeLabel: cur.size,
      total: this.money(cur.p * this.state.qty),
      unitLine: sub ? cur.size + ' · every month · [SUBSCRIPTION PRICE: TO CONFIRM]' : cur.size + ' · ' + this.money(cur.p) + ' a bag',
      sizes: S.map((s, i) => Object.assign({ size: s.size, price: this.money(s.p), note: s.note, pick: () => this.setState({ size: i }) }, on(i === this.state.size))),
      modes: [
        Object.assign({ title: 'One-time', note: 'Order once, pay once.', pick: () => this.setState({ mode: 'once' }) }, on(!sub)),
        Object.assign({ title: 'Subscribe', note: 'Fresh coffee at your door each month.', pick: () => this.setState({ mode: 'sub' }) }, on(sub))
      ],
      addToBag: () => this.saveBag({ size: this.state.size, qty: this.state.qty, mode: this.state.mode }),
      dec: () => this.setState({ qty: Math.max(1, this.state.qty - 1) }),
      inc: () => this.setState({ qty: Math.min(20, this.state.qty + 1) }),
      setStage: (el) => { this.stage = el; },
      setHero: (el) => { this.hero = el; }, setWord: (el) => { this.word = el; }, setDrift: (el) => { this.drift = el; },
      setFilm: (el) => { this.film = el; }, setFStage: (el) => { this.fstage = el; }, setTrack: (el) => { this.track = el; },
      setFCount: (el) => { this.fcount = el; }, setFBar: (el) => { this.fbar = el; },
      setTiltEl: (el) => { this.tiltEl = el; },
      tilt: (e) => {
        if (!this.stage || !this.tiltEl) return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const r = this.stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        this.tiltEl.style.transform = 'rotateY(' + (x * 34) + 'deg) rotateX(' + (-y * 14) + 'deg)';
      },
      untilt: () => { if (this.tiltEl) this.tiltEl.style.transform = ''; }
    };
  }
}

const DEFAULTS = {};

export default function Shop(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
