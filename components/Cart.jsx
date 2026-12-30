'use client';
// Converted from the Boneza design canvas (Cart.dc.html). Page logic is kept as designed.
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
.bp .spin-in{animation:bzspin 1.6s cubic-bezier(.2,.8,.2,1) both}
@keyframes bzspin{from{opacity:0;transform:perspective(1000px) translateY(120px) rotateY(-300deg) scale(.6)}to{opacity:1;transform:perspective(1000px) none}}
@media (prefers-reduced-motion:reduce){.bp .rise,.bp .spin-in{animation:none}}
.bp .strip-word{font:400 150px/1 'Hedvig Letters Serif',Georgia,serif;color:transparent;-webkit-text-stroke:1.5px #AA7F54;white-space:nowrap;letter-spacing:-0.03em}
@media (max-width:700px){.bp .done-h{font-size:48px!important}.bp .bag-img{height:300px!important}.bp .steps li{padding:5px 9px 5px 5px!important;font-size:12px!important;gap:6px!important}.bp .steps li>span:first-child{width:22px!important;height:22px!important;font-size:11px!important}.bp .steps{gap:5px!important}.bp .cart-h{font-size:64px!important}.bp .strip-word{font-size:72px!important}.bp .strip-ph{width:240px!important;height:300px!important}.bp .sum-sticky{position:static!important}.bp .hero-h{font-size:64px!important}.bp .hero{min-height:560px!important}.bp .big-num{font-size:150px!important}.bp .pad-m{padding:28px!important}.bp .grid2{grid-template-columns:1fr!important}.bp .one-m{grid-template-columns:1fr!important}.bp .thumb-m{height:150px!important}}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div className="bp" style={{ background: "#FBF8F3", color: "#1A1A1A", fontFamily: "Manrope, system-ui, sans-serif" }}>
        {" "}
        <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 40px 0" }}>
          {" "}
          <SiteHeader active={"cart"} phone={v.phone} count={v.count} />
          {" "}
        </div>
        {" "}
        <main className="wrap sec" style={{ maxWidth: "1280px", margin: "0 auto", padding: "56px 40px 100px" }}>
          {" "}
          <h1 ref={v.setHead} className="disp h-xl cart-h" style={{ margin: "0", fontSize: "150px", lineHeight: ".9", transformOrigin: "0 100%", willChange: "transform" }}>
            {v.heading}
          </h1>
          {" "}
          {v.showSteps ? (
            <>
              <ol aria-label="Checkout steps" className="steps" style={{ listStyle: "none", padding: "0", margin: "30px 0 0", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {(v.steps || []).map((st, st$i) => (
                  <Fragment key={st$i}>
                    <li aria-current={st.current} style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "9px 16px 9px 9px", borderRadius: "999px", background: st.bg, color: st.fg, fontSize: "14px", fontWeight: "700" }}>
                      {" "}
                      <span style={{ display: "inline-flex", width: "26px", height: "26px", borderRadius: "13px", alignItems: "center", justifyContent: "center", background: st.dot, color: st.dotFg, fontSize: "12.5px" }}>
                        {st.n}
                      </span>
                      {st.label}{" "}
                    </li>
                  </Fragment>
                ))}
              </ol>
            </>
          ) : null}
          {" "}
          {v.isDone ? (
            <>
              <section role="status" className="stack-m pad-m rise" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)", gap: "40px", alignItems: "center", padding: "56px", borderRadius: "36px", background: "#1A1A1A", color: "#FBF8F3", overflow: "hidden" }}>
                {" "}
                <div>
                  {" "}
                  <p className="mono" style={{ margin: "0", color: "#AA7F54" }}>
                    {"Order [ORDER NUMBER]"}
                  </p>
                  {" "}
                  <p className="disp done-h" style={{ margin: "18px 0 0", fontSize: "84px", lineHeight: ".95" }}>
                    {"Thank you"}{v.doneName}{"!"}
                  </p>
                  {" "}
                  <p style={{ margin: "22px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#CFC9C0", maxWidth: "520px" }}>
                    {v.payNote}
                  </p>
                  {" "}
                  <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#CFC9C0", maxWidth: "520px" }}>
                    {v.shipNote}
                  </p>
                  {" "}
                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "30px" }}>
                    {" "}
                    <a href={v.homeHref} className="pill" style={{ background: "#AA7F54", color: "#1A1A1A" }}>
                      {"Back to home"}
                    </a>
                    {" "}
                    <a href={v.storyHref} className="pill" style={{ background: "#262321", color: "#FBF8F3" }}>
                      {"Read our story"}
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div className="spin-in" style={{ animationDelay: ".25s" }}>
                    <div className="bag-bob">
                      <img className="bag-img" src="/images/bag.png" alt="The Boneza Coffee bag" style={{ display: "block", height: "420px", width: "auto", filter: "drop-shadow(0 40px 40px rgba(0,0,0,.5))" }} />
                    </div>
                  </div>
                </div>
                {" "}
              </section>
            </>
          ) : null}
          {" "}
          {v.notDone ? (
            <>
              <div className="stack-m" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: v.hasItem ? "minmax(0, 1.5fr) minmax(0, 1fr)" : "minmax(0, 1fr)", gap: "40px", alignItems: "start" }}>
                {" "}
                <div>
                  {" "}
                  {v.isBag ? (
                    <>
                      {v.hasItem ? (
                        <>
                          <div className="pad-m one-m rise" style={{ display: "grid", gridTemplateColumns: "150px minmax(0, 1fr)", gap: "28px", padding: "28px", borderRadius: "32px", background: "#F0E8DC", alignItems: "center" }}>
                            {" "}
                            <div className="thumb-m" style={{ height: "190px", borderRadius: "22px", background: "#AA7F54", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <img src="/images/bag.png" alt="" style={{ height: "170px", width: "auto", filter: "drop-shadow(0 14px 14px rgba(26,26,26,.35))" }} />
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <p className="mono" style={{ margin: "0", color: "#8A6A48" }}>
                                {"Single origin · Red Bourbon"}
                              </p>
                              {" "}
                              <p className="disp" style={{ margin: "8px 0 0", fontSize: "36px" }}>
                                {"Boneza coffee"}
                              </p>
                              {" "}
                              <div role="group" aria-label="Size" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px" }}>
                                {" "}
                                {(v.sizes || []).map((s, s$i) => (
                                  <Fragment key={s$i}>
                                    <button type="button" onClick={s.pick} aria-pressed={s.pressed} className="opt" style={{ cursor: "pointer", padding: "8px 14px", borderRadius: "999px", border: `1.5px solid ${s.border}`, background: s.bg, color: s.fg, font: "700 13.5px Manrope, sans-serif" }}>
                                      {s.size}{" · "}{s.price}
                                    </button>
                                  </Fragment>
                                ))}
                                {" "}
                              </div>
                              {" "}
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center", marginTop: "16px" }}>
                                {" "}
                                <div role="group" aria-label="Quantity" style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "4px", borderRadius: "999px", border: "1.5px solid #D9D1C5", background: "#fff" }}>
                                  {" "}
                                  <button type="button" onClick={v.dec} aria-label="One bag fewer" style={{ width: "40px", height: "40px", borderRadius: "20px", border: "0", background: "#F0E8DC", font: "600 19px Manrope, sans-serif", cursor: "pointer", color: "#1A1A1A" }}>
                                    {"−"}
                                  </button>
                                  {" "}
                                  <span aria-live="polite" style={{ minWidth: "32px", textAlign: "center", fontWeight: "700" }}>
                                    {v.qty}
                                  </span>
                                  {" "}
                                  <button type="button" onClick={v.inc} aria-label="One bag more" style={{ width: "40px", height: "40px", borderRadius: "20px", border: "0", background: "#F0E8DC", font: "600 19px Manrope, sans-serif", cursor: "pointer", color: "#1A1A1A" }}>
                                    {"+"}
                                  </button>
                                  {" "}
                                </div>
                                {" "}
                                <button type="button" onClick={v.remove} style={{ border: "0", background: "none", padding: "8px 4px", font: "600 14px Manrope, sans-serif", textDecoration: "underline", cursor: "pointer", color: "#5A4A3A" }}>
                                  {"Remove"}
                                </button>
                                {" "}
                                <p className="disp" style={{ margin: "0 0 0 auto", fontSize: "30px" }}>
                                  {v.subtotal}
                                </p>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "26px" }}>
                            {" "}
                            <button type="button" onClick={v.toDelivery} className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3" }}>
                              {"Continue to delivery →"}
                            </button>
                            {" "}
                            <a href={v.shopHref} className="pill" style={{ background: "#F0E8DC", color: "#1A1A1A" }}>
                              {"Keep shopping"}
                            </a>
                            {" "}
                          </div>
                        </>
                      ) : null}
                      {v.noItem ? (
                        <>
                          <div className="pad-m rise" style={{ padding: "56px", borderRadius: "32px", background: "#F0E8DC" }}>
                            {" "}
                            <p className="disp" style={{ margin: "0", fontSize: "48px" }}>
                              {"Your bag is empty."}
                            </p>
                            {" "}
                            <p style={{ margin: "14px 0 0", fontSize: "17px", color: "#4A4038" }}>
                              {"Fresh Red Bourbon from Boneza is one click away."}
                            </p>
                            {" "}
                            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "26px" }}>
                              {" "}
                              <a href={v.shopHref} className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3" }}>
                                {"Shop the coffee →"}
                              </a>
                              {" "}
                              {v.canUndo ? (
                                <button type="button" onClick={v.undo} className="pill" style={{ background: "#FBF8F3", color: "#1A1A1A" }}>
                                  {"Put it back"}
                                </button>
                              ) : null}
                              {" "}
                            </div>
                            {" "}
                          </div>
                        </>
                      ) : null}
                    </>
                  ) : null}
                  {" "}
                  {v.isDelivery ? (
                    <>
                      <form className="rise" onSubmit={v.toPayment} onInput={v.keep}>
                        {" "}
                        <fieldset style={{ border: "0", padding: "0", margin: "0" }}>
                          {" "}
                          <legend className="mono" style={{ padding: "0", marginBottom: "14px" }}>
                            {"How should it reach you?"}
                          </legend>
                          {" "}
                          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                            {" "}
                            {(v.ships || []).map((o, o$i) => (
                              <Fragment key={o$i}>
                                <button type="button" onClick={o.pick} aria-pressed={o.pressed} className="opt" style={{ textAlign: "left", cursor: "pointer", padding: "20px", borderRadius: "22px", border: `1.5px solid ${o.border}`, background: o.bg, color: o.fg, fontFamily: "Manrope, sans-serif", minHeight: "150px" }}>
                                  {" "}
                                  <span style={{ display: "block", font: "400 28px 'Hedvig Letters Serif', Georgia, serif", letterSpacing: "-0.02em" }}>
                                    {o.title}
                                  </span>
                                  {" "}
                                  <span style={{ display: "block", marginTop: "8px", fontSize: "13.5px", lineHeight: "1.5" }}>
                                    {o.note}
                                  </span>
                                  {" "}
                                  <span style={{ display: "block", marginTop: "10px", fontSize: "13px", fontWeight: "700" }}>
                                    {o.fee}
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
                        <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "26px" }}>
                          {" "}
                          <label>
                            <span className="lbl">
                              {"Full name *"}
                            </span>
                            <input className="field" name="name" defaultValue={v.f.name} required={true} autoComplete="name" />
                          </label>
                          {" "}
                          <label>
                            <span className="lbl">
                              {"Phone *"}
                            </span>
                            <input className="field" name="tel" defaultValue={v.f.tel} type="tel" required={true} autoComplete="tel" placeholder="+250" />
                          </label>
                          {" "}
                        </div>
                        {" "}
                        {v.needsAddress ? (
                          <>
                            <label style={{ display: "block", marginTop: "16px" }}>
                              <span className="lbl">
                                {"Delivery address *"}
                              </span>
                              <input className="field" name="address" defaultValue={v.f.address} required={true} autoComplete="street-address" placeholder="District, sector, street, house" />
                            </label>
                          </>
                        ) : null}
                        {" "}
                        {v.isPickup ? (
                          <>
                            <p style={{ margin: "16px 0 0", padding: "16px 18px", borderRadius: "16px", background: "#F0E8DC", fontSize: "15px", lineHeight: "1.6" }}>
                              {"Pick up at our shop: "}
                              <strong>
                                {"KN 51 St, No. 11, Kigali"}
                              </strong>
                              {". [OPENING HOURS: TO CONFIRM WITH BONEZA]"}
                            </p>
                          </>
                        ) : null}
                        {" "}
                        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "26px" }}>
                          {" "}
                          <button type="submit" className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3" }}>
                            {"Continue to payment →"}
                          </button>
                          {" "}
                          <button type="button" onClick={v.toBag} className="pill" style={{ background: "#F0E8DC", color: "#1A1A1A" }}>
                            {"Back to bag"}
                          </button>
                          {" "}
                        </div>
                        {" "}
                      </form>
                    </>
                  ) : null}
                  {" "}
                  {v.isPayment ? (
                    <>
                      <form className="rise" onSubmit={v.placeOrder} onInput={v.keep}>
                        {" "}
                        <fieldset style={{ border: "0", padding: "0", margin: "0" }}>
                          {" "}
                          <legend className="mono" style={{ padding: "0", marginBottom: "14px" }}>
                            {"Pay with"}
                          </legend>
                          {" "}
                          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                            {" "}
                            {(v.pays || []).map((o, o$i) => (
                              <Fragment key={o$i}>
                                <button type="button" onClick={o.pick} aria-pressed={o.pressed} className="opt" style={{ textAlign: "left", cursor: "pointer", padding: "18px 20px", borderRadius: "22px", border: `1.5px solid ${o.border}`, background: o.bg, color: o.fg, fontFamily: "Manrope, sans-serif", minHeight: "96px" }}>
                                  {" "}
                                  <span style={{ display: "inline-flex", padding: "5px 10px", borderRadius: "8px", background: o.chip, color: o.chipFg, font: "800 12px Manrope, sans-serif", letterSpacing: ".04em" }}>
                                    {o.badge}
                                  </span>
                                  {" "}
                                  <span style={{ display: "block", marginTop: "10px", fontSize: "16px", fontWeight: "700" }}>
                                    {o.title}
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
                        {v.isMobile ? (
                          <>
                            <label style={{ display: "block", marginTop: "24px" }}>
                              <span className="lbl">
                                {v.walletLabel}{" *"}
                              </span>
                              <input className="field" name="wallet" defaultValue={v.f.wallet} type="tel" required={true} autoComplete="tel" placeholder="07X XXX XXXX" />
                            </label>
                            <p style={{ margin: "14px 0 0", display: "flex", gap: "12px", alignItems: "flex-start", padding: "16px 18px", borderRadius: "16px", background: "#F0E8DC", fontSize: "15px", lineHeight: "1.6" }}>
                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#AA7F54" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}>
                                <rect x="6" y="2" width="12" height="20" rx="2.5"></rect>
                                <path d="M11 18h2"></path>
                              </svg>
                              <span>
                                {v.walletNote}
                              </span>
                            </p>
                          </>
                        ) : null}
                        {" "}
                        {v.isCard ? (
                          <>
                            <div style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
                              {" "}
                              <label>
                                <span className="lbl">
                                  {"Name on card *"}
                                </span>
                                <input className="field" name="cname" defaultValue={v.f.cname} required={true} autoComplete="cc-name" />
                              </label>
                              {" "}
                              <label>
                                <span className="lbl">
                                  {"Card number *"}
                                </span>
                                <input className="field" name="cnum" defaultValue={v.f.cnum} required={true} inputMode="numeric" autoComplete="cc-number" placeholder="Visa or Mastercard" />
                              </label>
                              {" "}
                              <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                                {" "}
                                <label>
                                  <span className="lbl">
                                    {"Expiry *"}
                                  </span>
                                  <input className="field" name="cexp" defaultValue={v.f.cexp} required={true} autoComplete="cc-exp" placeholder="MM / YY" />
                                </label>
                                {" "}
                                <label>
                                  <span className="lbl">
                                    {"Security code *"}
                                  </span>
                                  <input className="field" name="ccvc" defaultValue={v.f.ccvc} required={true} inputMode="numeric" autoComplete="cc-csc" placeholder="CVC" />
                                </label>
                                {" "}
                              </div>
                              {" "}
                            </div>
                          </>
                        ) : null}
                        {" "}
                        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "26px" }}>
                          {" "}
                          <button type="submit" className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3" }}>
                            <span>
                              {v.payBtn}
                            </span>
                          </button>
                          {" "}
                          <button type="button" onClick={v.toDelivery} className="pill" style={{ background: "#F0E8DC", color: "#1A1A1A" }}>
                            {"Back to delivery"}
                          </button>
                          {" "}
                        </div>
                        {" "}
                        <p style={{ margin: "14px 0 0", fontSize: "13px", color: "#6B5F55" }}>
                          {"Design prototype: no payment is taken."}
                        </p>
                        {" "}
                      </form>
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
                {/* Nothing to sum up when the bag is empty. */}
                {v.hasItem ? (
                <aside aria-label="Order summary" className="pad-m sum-sticky" style={{ position: "sticky", top: "24px", padding: "32px", borderRadius: "32px", background: "#1A1A1A", color: "#FBF8F3" }}>
                  {" "}
                  <p className="mono" style={{ margin: "0", color: "#AA7F54" }}>
                    {"Your order"}
                  </p>
                  {" "}
                  <dl style={{ margin: "22px 0 0", display: "grid", gridTemplateColumns: "1fr auto", rowGap: "14px", fontSize: "15px" }}>
                    <dt style={{ color: "#CFC9C0" }}>
                      {v.lineLabel}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "700", textAlign: "right" }}>
                      {v.subtotal}
                    </dd>
                    <dt style={{ color: "#CFC9C0" }}>
                      {"Delivery · "}{v.shipTitle}
                    </dt>
                    <dd style={{ margin: "0", fontWeight: "700", textAlign: "right" }}>
                      {v.shipFee}
                    </dd>
                  </dl>
                  {" "}
                  <div style={{ marginTop: "22px", paddingTop: "20px", borderTop: "1px solid #3A3532", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                    {" "}
                    <span style={{ fontWeight: "700" }}>
                      {"Total"}
                    </span>
                    <span className="disp" aria-live="polite" style={{ fontSize: "36px", textAlign: "right" }}>
                      {v.total}
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <ul style={{ listStyle: "none", padding: "0", margin: "26px 0 0", display: "grid", gap: "8px", fontSize: "13.5px", color: "#CFC9C0" }}>
                    <li>
                      {"Kigali: delivered within 24 hours"}
                    </li>
                    <li>
                      {"Free pick-up at KN 51 St, No. 11"}
                    </li>
                    <li>
                      {"MTN MoMo · Airtel Money · Visa · Mastercard"}
                    </li>
                  </ul>
                  {" "}
                </aside>
                ) : null}
                {" "}
              </div>
            </>
          ) : null}
          {" "}
        </main>
        {" "}
        <section ref={v.setStrip} aria-label="From Boneza to your cup" style={{ overflow: "hidden", padding: "20px 0 120px" }}>
          {" "}
          <p ref={v.setWordA} aria-hidden="true" className="strip-word" style={{ margin: "0", willChange: "transform" }}>
            {"Boneza · Rutsiro · Lake Kivu · Boneza · Rutsiro · Lake Kivu"}
          </p>
          {" "}
          <ul ref={v.setRow} style={{ listStyle: "none", margin: "30px 0 0", padding: "0", display: "flex", gap: "22px", width: "max-content", willChange: "transform" }}>
            <li className="strip-ph" style={{ flex: "0 0 auto", width: "360px", height: "440px", borderRadius: "28px", overflow: "hidden", marginTop: "0px" }}>
              <img src="/images/lake-kivu.jpg" alt="Lake Kivu seen from the hills of Boneza" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </li>
            <li className="strip-ph" style={{ flex: "0 0 auto", width: "360px", height: "440px", borderRadius: "28px", overflow: "hidden", marginTop: "60px" }}>
              <img src="/images/hand-cherries.jpg" alt="A hand holding freshly picked red coffee cherries" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </li>
            <li className="strip-ph" style={{ flex: "0 0 auto", width: "360px", height: "440px", borderRadius: "28px", overflow: "hidden", marginTop: "0px" }}>
              <img src="/images/women-drying-beds.jpg" alt="Women at the coffee drying beds, Lake Kivu behind them" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </li>
            <li className="strip-ph" style={{ flex: "0 0 auto", width: "360px", height: "440px", borderRadius: "28px", overflow: "hidden", marginTop: "60px" }}>
              <img src="/images/washing-station.jpg" alt="Drying beds above Lake Kivu" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </li>
            <li className="strip-ph" style={{ flex: "0 0 auto", width: "360px", height: "440px", borderRadius: "28px", overflow: "hidden", marginTop: "0px" }}>
              <img src="/images/bag-cherries-beans.jpg" alt="A Boneza bag with cherries, beans and cups at the drying beds" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </li>
            <li className="strip-ph" style={{ flex: "0 0 auto", width: "360px", height: "440px", borderRadius: "28px", overflow: "hidden", marginTop: "60px" }}>
              <img src="/images/bag-latte.jpg" alt="A Boneza bag beside a latte on a wooden table" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </li>
          </ul>
          {" "}
          <p className="mono" style={{ maxWidth: "1280px", margin: "36px auto 0", padding: "0 40px", color: "#8A6A48" }}>
            {"From the hills above Lake Kivu to your cup"}
          </p>
          {" "}
        </section>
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
    this.state = { step: 0, size: b && b.size >= 0 && b.size <= 2 ? b.size : 1, qty: b && b.qty > 0 ? b.qty : 1, removed: !b || !(b.qty > 0), canUndo: false, mode: b && b.mode === 'sub' ? 'sub' : 'once', ship: 'kigali', pay: 'momo', name: '' };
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
    this.hs = 0; this.ss = 0; this.last = 0; this.lastStep = this.state.step;
    const loop = (t) => { const dt = this.last ? Math.min(64, t - this.last) : 16; this.last = t; this.frame(dt); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  toTop() {
    const el = this.head, r = el.getBoundingClientRect();
    if (r.top >= 0) return;
    let p = el.parentElement;
    while (p && p !== document.body) {
      const o = getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) break;
      p = p.parentElement;
    }
    const sc = p && p !== document.body ? p : (document.scrollingElement || document.documentElement);
    const top = sc === p ? sc.scrollTop + r.top - p.getBoundingClientRect().top - 24 : sc.scrollTop + r.top - 24;
    try { sc.scrollTo({ top: Math.max(0, top), behavior: this.reduce ? 'auto' : 'smooth' }); } catch (e) { sc.scrollTop = Math.max(0, top); }
  }
  frame(dt) {
    const cl = (v) => Math.max(0, Math.min(1, v)), ease = this.reduce ? 1 : 1 - Math.exp(-dt / 120), ih = window.innerHeight || 900;
    if (this.head) {
      const r = this.head.parentNode.getBoundingClientRect();
      this.hs += (cl((200 - r.top) / 320) - this.hs) * ease;
      this.head.style.transform = 'scale(' + (1 - 0.3 * this.hs).toFixed(4) + ')';
      this.head.style.opacity = (1 - 0.35 * this.hs).toFixed(3);
    }
    if (this.strip && this.row) {
      const r = this.strip.getBoundingClientRect(), g = cl((ih - r.top) / (ih + r.height));
      this.ss += (g - this.ss) * ease;
      const W = this.strip.clientWidth || 1440, rw = this.row.scrollWidth || 2400, span = Math.max(0, rw - W);
      this.row.style.transform = 'translate3d(' + (40 - this.ss * (span + 80)).toFixed(1) + 'px,0,0)';
      if (this.wordA) this.wordA.style.transform = 'translate3d(' + (-0.45 * (this.wordA.scrollWidth || 3000) * (1 - this.ss)).toFixed(1) + 'px,0,0)';
    }
  }
  componentDidUpdate() {
    const s = this.state;
    if (this.lastStep !== undefined && this.lastStep !== s.step && this.head) this.toTop();
    this.lastStep = s.step;
    this.saveBag({ size: s.size, qty: s.removed || s.step === 3 ? 0 : s.qty, mode: s.mode });
  }
  money(n) { return 'RWF ' + n.toLocaleString('en-US'); }
  renderVals() {
    const P = !!this.props.phone;
    const L = (d, p) => (P ? p : d);
    const st = this.state;
    const S = [{ size: '250 g', p: 6000 }, { size: '500 g', p: 12000 }, { size: '1 kg', p: 24000 }];
    const cur = S[st.size];
    const qty = st.removed ? 0 : st.qty;
    const sub = cur.p * qty;
    const on = (k) => ({ bg: k ? '#1A1A1A' : '#FFFFFF', fg: k ? '#FBF8F3' : '#1A1A1A', border: k ? '#1A1A1A' : '#D9D1C5', pressed: !!k });
    const SH = {
      kigali: { title: 'Kigali', note: 'At your door within 24 hours.', fee: '[FEE: TO CONFIRM]', done: 'We will deliver in Kigali within 24 hours.' },
      rest: { title: 'Rest of Rwanda', note: '[DELIVERY DAYS: TO CONFIRM WITH BONEZA]', fee: '[FEE: TO CONFIRM]', done: 'We will deliver to you: [DELIVERY DAYS: TO CONFIRM WITH BONEZA].' },
      pickup: { title: 'Pick up', note: 'From our shop at KN 51 St, No. 11, Kigali.', fee: 'Free', done: 'Pick up your coffee at KN 51 St, No. 11, Kigali.' }
    };
    const PY = {
      momo: { title: 'MTN MoMo', badge: 'MoMo', chip: '#FFCB05', chipFg: '#1A1A1A', label: 'MTN MoMo number' },
      airtel: { title: 'Airtel Money', badge: 'airtel', chip: '#E40000', chipFg: '#FFFFFF', label: 'Airtel Money number' },
      card: { title: 'Visa or Mastercard', badge: 'CARD', chip: '#262321', chipFg: '#FBF8F3', label: '' }
    };
    const ship = SH[st.ship], free = st.ship === 'pickup';
    const total = free ? this.money(sub) : this.money(sub) + ' + delivery';
    const labels = ['Bag', 'Delivery', 'Payment', 'Done'];
    const go = (n) => () => this.setState({ step: n });
    return {
      phone: P,
      setHead: (el) => { this.head = el; }, setStrip: (el) => { this.strip = el; }, setRow: (el) => { this.row = el; }, setWordA: (el) => { this.wordA = el; },
      homeHref: L('/', '/'),
      shopHref: L('/shop', '/shop') + '?bag=' + st.size + '-' + Math.max(1, st.qty) + '-' + st.mode,
      storyHref: L('/story', '/story'),
      count: st.step === 3 ? 0 : qty,
      heading: st.step === 3 ? 'Order placed' : (st.step === 0 ? 'Your bag' : 'Checkout'),
      showSteps: st.step < 3,
      steps: labels.map((l, i) => ({
        n: i + 1, label: l, current: i === st.step ? 'step' : undefined,
        bg: i === st.step ? '#1A1A1A' : (i < st.step ? '#E8DCCB' : '#F0E8DC'),
        fg: i === st.step ? '#FBF8F3' : '#1A1A1A',
        dot: i <= st.step ? '#AA7F54' : '#FBF8F3', dotFg: '#1A1A1A'
      })),
      isDone: st.step === 3, notDone: st.step !== 3,
      isBag: st.step === 0, isDelivery: st.step === 1, isPayment: st.step === 2,
      hasItem: !st.removed, noItem: st.removed,
      qty: st.qty,
      sizes: S.map((s, i) => Object.assign({ size: s.size, price: this.money(s.p), pick: () => this.setState({ size: i }) }, on(i === st.size))),
      dec: () => this.setState({ qty: Math.max(1, st.qty - 1) }),
      inc: () => this.setState({ qty: Math.min(20, st.qty + 1) }),
      remove: () => this.setState({ removed: true, canUndo: true }),
      canUndo: !!st.canUndo,
      undo: () => this.setState({ removed: false, qty: Math.max(1, st.qty) }),
      lineLabel: 'Boneza coffee ' + cur.size + ' × ' + qty + (st.mode === 'sub' ? ' · every month' : ''),
      subtotal: this.money(sub),
      shipTitle: ship.title, shipFee: ship.fee, total: total,
      ships: Object.keys(SH).map((k) => Object.assign({ title: SH[k].title, note: SH[k].note, fee: SH[k].fee, pick: () => this.setState({ ship: k }) }, on(k === st.ship))),
      needsAddress: !free, isPickup: free,
      pays: Object.keys(PY).map((k) => Object.assign({ title: PY[k].title, badge: PY[k].badge, chip: PY[k].chip, chipFg: PY[k].chipFg, pick: () => this.setState({ pay: k }) }, on(k === st.pay))),
      isMobile: st.pay !== 'card', isCard: st.pay === 'card',
      walletLabel: PY[st.pay].label,
      toBag: go(0), toDelivery: go(1),
      // What the buyer typed stays in memory only, so stepping back keeps it.
      f: this.typed || (this.typed = {}),
      keep: (e) => { const t = e.target; if (t && t.name) (this.typed || (this.typed = {}))[t.name] = t.value; },
      toPayment: (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        this.setState({ step: 2, name: String(f.get('name') || '').trim().split(' ')[0] });
      },
      placeOrder: (e) => { e.preventDefault(); this.setState({ step: 3 }); },
      doneName: st.name ? ', ' + st.name : '',
      payNote: st.pay === 'card' ? 'Your card payment of ' + total + ' is confirmed.' : 'Approve the ' + PY[st.pay].title + ' prompt on your phone to confirm your payment.',
      shipNote: ship.done,
      payBtn: 'Pay ' + total + ' →',
      walletNote: 'You\'ll get a prompt on this phone. Enter your PIN to approve ' + total + '.'
    };
  }
}

const DEFAULTS = {};

export default function Cart(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
