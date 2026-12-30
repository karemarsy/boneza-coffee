'use client';
// Converted from the Boneza design canvas (TheBag.dc.html). Page logic is kept as designed.
import React, { Fragment } from 'react';
import { DCLogic, usePhone } from '@/lib/dc';


const CSS = `body{margin:0;background:#1A1A1A}
.bz *{box-sizing:border-box}
.bz a{color:inherit}
.bz .disp{font-family:'Hedvig Letters Serif',Georgia,serif;font-weight:400;letter-spacing:-0.035em;line-height:.92}
.bz .mono{font-family:Manrope,sans-serif;font-weight:700;font-size:11.5px;letter-spacing:.16em;text-transform:uppercase}
.bz .serif{font-family:'Hedvig Letters Serif',Georgia,serif;font-style:normal;font-weight:400;letter-spacing:-0.01em}
.bz .hdr-menu{display:none!important}
.bz .pill{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 24px;border-radius:999px;font:600 15px 'DM Sans',sans-serif;text-decoration:none;cursor:pointer;border:0;transition:transform .35s cubic-bezier(.2,.8,.2,1),background .3s}
.bz .pill:hover{transform:translateY(-3px) scale(1.03)}
.bz .pill:focus-visible,.bz button:focus-visible,.bz a:focus-visible{outline:3px solid #AA7F54;outline-offset:3px}
.bz .size-card .bagimg{transition:transform .6s cubic-bezier(.2,.8,.2,1),filter .6s}
.bz .size-card:hover .bagimg{filter:drop-shadow(0 50px 40px rgba(170,127,84,.35))}
.bz .size-card .ghost{transition:opacity .5s,transform .6s cubic-bezier(.2,.8,.2,1)}
.bz .foot-bag{transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.bz footer:hover .foot-bag{transform:translate(-50%,-62%) rotate(-6deg)}
.bz .stack img{transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.bz .stack:hover img:nth-child(1){transform:translate(-200px,30px) rotate(-18deg)!important}
.bz .stack:hover img:nth-child(2){transform:translate(0,-50px) rotate(3deg)!important}
.bz .stack:hover img:nth-child(3){transform:translate(210px,20px) rotate(16deg)!important}
@media (prefers-reduced-motion: reduce){.bz *{transition:none!important}}
@media (min-width: 701px) and (max-width: 1320px){.bz .front-word{font-size:124px!important;bottom:270px!important}}
@media (max-width: 700px){
.bz .hdr{top:10px!important;padding:6px 6px 6px 12px!important}
.bz .hdr-logo{height:50px!important;margin:-10px 0 -10px -4px!important}
.bz .hdr-nav{display:none!important}
.bz .hdr-menu{display:inline-flex!important;margin-left:auto;padding:0 18px!important}
.bz .hdr-nav.open{display:flex!important;flex-direction:column;position:absolute;top:calc(100% + 8px);left:0;right:0;gap:0!important;padding:8px 10px;background:#1A1A1A;border-radius:24px;box-shadow:0 18px 40px -20px rgba(0,0,0,.6)}
.bz .hdr-nav.open a{display:flex;align-items:center;min-height:48px;padding:0 14px;font-size:16px;color:#FBF8F3;border-bottom:1px solid rgba(251,248,243,.08)}
.bz .hdr-nav.open a:last-child{border-bottom:0}
.bz .hw1{font-size:97px!important}.bz .hw2{font-size:92px!important}.bz .hw3{font-size:85px!important}.bz .hw4{font-size:88px!important}.bz .hw5{font-size:64px!important}
.bz .front-word{font-size:69px!important;bottom:200px!important}
.bz .hero-copy{left:20px!important;right:20px!important;bottom:28px!important;width:auto!important;height:150px!important}
.bz .hero-copy p:last-child{font-size:16px!important}
.bz .hero-rail{top:84px!important;right:20px!important;bottom:auto!important;gap:8px!important}
.bz .hero-rail .rail-hint{display:none}
.bz .hero-rail .rail-bar{width:22px!important}
.bz .hero-cta{bottom:196px!important}
.bz .sec{padding:90px 20px!important}
.bz .sec-head{flex-direction:column!important;align-items:flex-start!important;gap:20px!important}
.bz .h-shop{font-size:69px!important}
.bz .shop-grid{grid-template-columns:1fr!important;height:auto!important;gap:56px!important}
.bz .shop-line{display:none}
.bz .size-card{height:auto!important}
.bz .size-card .ghost{font-size:139px!important;top:38%!important}
.bz .size-row{height:auto!important;padding-top:18px!important}
.bz .mq{font-size:79px!important}
.bz .hands{padding:90px 0 70px!important}
.bz .hands-head{flex-direction:column!important;align-items:flex-start!important;padding:0 20px!important;gap:18px!important}
.bz .h-hands{font-size:57px!important}
.bz .ring-wrap{height:580px!important;margin-top:24px!important}
.bz .ring{--rz:340px!important}
.bz .ring figure{left:-150px!important;top:-210px!important;width:300px!important;height:420px!important}
.bz .two-col{grid-template-columns:1fr!important;gap:44px!important}
.bz .h-door{font-size:79px!important}
.bz .door-photo{height:470px!important}
.bz .drop-bag{height:180px!important;right:-6px!important;top:-40px!important}
.bz .stack{zoom:.58;height:620px!important}
.bz .h-trade{font-size:59px!important}
.bz .foot{height:720px!important}
.bz .foot-cols{flex-direction:column!important;padding:40px 20px 0!important;gap:14px!important}
.bz .foot-cols > span{text-align:left!important}
.bz .foot-cols .serif{font-size:24px!important}
.bz .foot-bag{height:220px!important;bottom:70px!important;transform:translate(-50%,0) rotate(4deg)!important}
.bz .foot-cols a{display:inline-flex;align-items:center;min-height:44px}
.bz .foot-word{font-size:100px!important;bottom:-6px!important}
.bz .pill{min-height:44px}
}
.bz .gl-on > :not(.bshadow){opacity:0!important}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div className="bz" onPointerMove={v.onRootMove} style={{ position: "relative", background: "#1A1A1A", color: "#FBF8F3", fontFamily: "Manrope, system-ui, sans-serif", overflowX: "clip" }}>
        {" "}
        <canvas ref={v.setSplash} aria-hidden="true" style={{ position: "fixed", left: "0", top: "0", width: "100%", height: "100%", zIndex: "100", pointerEvents: "none", background: "#1A1A1A", display: "block" }}></canvas>
        {" "}
        <div ref={v.setCursor} aria-hidden="true" style={{ position: "fixed", left: "0", top: "0", zIndex: "80", pointerEvents: "none", width: "18px", height: "18px", margin: "-9px 0 0 -9px", borderRadius: "50%", background: "#AA7F54", display: "none", alignItems: "center", justifyContent: "center", transition: "width .3s, height .3s, margin .3s", font: "700 11px Manrope, sans-serif", letterSpacing: ".12em", color: "#1A1A1A" }}>
          <span ref={v.setCursorLabel}></span>
        </div>
        {" "}
        <header className="hdr" style={{ position: "fixed", top: "18px", left: "50%", transform: "translateX(-50%)", zIndex: "60", width: "min(1180px, calc(100% - 32px))", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "10px 10px 10px 24px", borderRadius: "999px", background: "rgba(26,26,26,0.72)", backdropFilter: "blur(14px)", border: "1px solid rgba(251,248,243,0.12)" }}>
          {" "}
          <a href="#top" className="hdr-logo" aria-label="Boneza Coffee, back to top" style={{ display: "block", height: "64px", margin: "-14px 0 -14px -8px", lineHeight: "0" }}>
            <img src="/images/logo-light.png" alt="Boneza Coffee, flavours of our origin" style={{ height: "100%", width: "auto", display: "block" }} />
          </a>
          {" "}
          <nav id="home-nav" aria-label="Main" className={v.menuClass} onClick={v.closeMenu} style={{ display: "flex", gap: "30px", fontSize: "14px", fontWeight: "500" }}>
            {" "}
            <a href={v.navShop} style={{ textDecoration: "none" }}>
              {"Shop"}
            </a>
            {" "}
            <a href={v.navStory} style={{ textDecoration: "none" }}>
              {"Our story"}
            </a>
            {" "}
            <a href={v.navWholesale} style={{ textDecoration: "none" }}>
              {"Wholesale"}
            </a>
            {" "}
            <a href={v.navContact} style={{ textDecoration: "none" }}>
              {"Contact"}
            </a>
            {" "}
          </nav>
          {" "}
          <button type="button" className="pill hdr-menu" aria-expanded={v.menuOpen} aria-controls="home-nav" onClick={v.toggleMenu} style={{ background: "transparent", color: "#FBF8F3", border: "1px solid rgba(251,248,243,0.35)" }}>
            {v.menuOpen ? "Close" : "Menu"}
          </button>
          {" "}
          <a href={v.navCart} ref={v.setCartBtn} className="pill" style={{ background: "#AA7F54", color: "#1A1A1A" }}>
            {"Bag "}
            <span style={{ display: "inline-flex", minWidth: "26px", height: "26px", borderRadius: "13px", alignItems: "center", justifyContent: "center", background: "#1A1A1A", color: "#FBF8F3", fontSize: "13px" }}>
              {v.cart}
            </span>
          </a>
          {" "}
        </header>
        {" "}
        <section id="top" ref={v.setHero} aria-label="The Boneza bag, from the hill to your cup" style={{ position: "relative", height: `${v.heroH}px` }}>
          {" "}
          <div ref={v.setStage} style={{ position: "sticky", top: "0", height: "900px", overflow: "hidden", color: "#1A1A1A" }}>
            {" "}
            <div ref={v.setBg} style={{ position: "absolute", inset: "0", background: "#FBF8F3" }}></div>
            {" "}
            <div ref={v.setWords} aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none" }}>
              {" "}
              <div className="disp hw1" style={{ position: "absolute", left: "0", right: "0", top: "50%", textAlign: "center", fontSize: "370px", color: "#1A1A1A", whiteSpace: "nowrap" }}>
                {"Boneza"}
              </div>
              {" "}
              <div className="disp hw2" style={{ position: "absolute", left: "0", right: "0", top: "50%", textAlign: "center", fontSize: "360px", color: "#FBF8F3", whiteSpace: "nowrap" }}>
                {"1,900 m"}
              </div>
              {" "}
              <div className="disp hw3" style={{ position: "absolute", left: "0", right: "0", top: "50%", textAlign: "center", fontSize: "240px", color: "#1A1A1A", whiteSpace: "nowrap" }}>
                {"Red"}
                <br />
                {"Bourbon"}
              </div>
              {" "}
              <div className="disp hw4" style={{ position: "absolute", left: "0", right: "0", top: "50%", textAlign: "center", fontSize: "330px", color: "#2B2B2B", whiteSpace: "nowrap" }}>
                {"Open up"}
              </div>
              {" "}
              <div className="disp hw5" style={{ position: "absolute", left: "0", right: "0", top: "50%", textAlign: "center", fontSize: "300px", color: "#1A1A1A", whiteSpace: "nowrap" }}>
                {"Kigali 24h"}
              </div>
              {" "}
            </div>
            {" "}
            <canvas ref={v.setBack} aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" }}></canvas>
            {" "}
            <div style={{ position: "absolute", left: "50%", top: "50%", width: "0", height: "0", perspective: "1400px" }}>
              {" "}
              <div ref={v.setBag} onPointerDown={v.bagDown} onClick={v.bagTap} onPointerEnter={v.bagEnter} onPointerLeave={v.bagLeave} role="img" aria-label="The Boneza Coffee bag: black pouch, orange label, single origin 100% Arabica" style={{ position: "absolute", left: "-154px", top: "-280px", width: "308px", height: "560px", transformStyle: "preserve-3d", cursor: "grab", touchAction: "pan-y", willChange: "transform" }}>
                {" "}
                <div ref={v.setShadow} className="bshadow" style={{ position: "absolute", left: "-10%", right: "-10%", bottom: "-46px", height: "60px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,0.45), transparent)", transform: "translateZ(-60px)" }}></div>
                {" "}
                <div style={{ position: "absolute", inset: "14% 12% 6% 10%", background: "#121010", borderRadius: "10px", transform: "translateZ(-18px)" }}></div>
                {" "}
                <div style={{ position: "absolute", top: "14%", bottom: "6%", right: "6%", width: "18px", background: "linear-gradient(90deg, #262220, #0b0a09)", transformOrigin: "right center", transform: "rotateY(90deg)" }}></div>
                {" "}
                <img ref={v.setBagBack} src="/images/bag.png" alt="" draggable="false" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", filter: "grayscale(1) brightness(.32) contrast(1.1)", userSelect: "none" }} />
                {" "}
                <img src="/images/bag.png" alt="" draggable="false" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", clipPath: "inset(9% 0 0 0)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", userSelect: "none" }} />
                {" "}
                <img ref={v.setBagTop} src="/images/bag.png" alt="" draggable="false" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", clipPath: "inset(0 0 91% 0)", transformOrigin: "20% 9%", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", userSelect: "none" }} />
                {" "}
                <div ref={v.setSheen} style={{ position: "absolute", inset: "9% 6% 2% 3%", borderRadius: "8px", background: "linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.16) 45%, transparent 60%) 0 0 / 300% 100%", mixBlendMode: "screen", pointerEvents: "none", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}></div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <canvas ref={v.setGL} aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" }}></canvas>
            {" "}
            <canvas ref={v.setFront} aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" }}></canvas>
            {" "}
            <div ref={v.setFrontWord} className="disp front-word" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "70px", textAlign: "center", fontSize: "156px", color: "transparent", WebkitTextStroke: "2px #AA7F54", whiteSpace: "nowrap", pointerEvents: "none" }}>
              {"coffee"}
            </div>
            {" "}
            <div ref={v.setCopy} className="hero-copy" style={{ position: "absolute", left: "64px", bottom: "64px", width: "380px", height: "190px" }}>
              {" "}
              {(v.chapters || []).map((c, c$i) => (
                <Fragment key={c$i}>
                  <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", opacity: "0", transition: "opacity .45s, transform .6s cubic-bezier(.2,.8,.2,1)" }}>
                    {" "}
                    <p className="mono" style={{ margin: "0 0 12px", color: c.accent }}>
                      {c.n}{" · "}{c.tag}
                    </p>
                    {" "}
                    <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.5", fontWeight: "500" }}>
                      {c.body}
                    </p>
                    {" "}
                  </div>
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <div ref={v.setRail} className="hero-rail" style={{ position: "absolute", right: "64px", bottom: "64px", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "14px" }}>
              {" "}
              <span className="mono" ref={v.setAlt} style={{ fontSize: "13px" }}>
                {"1,460 M"}
              </span>
              {" "}
              <div style={{ display: "flex", gap: "6px" }}>
                {" "}
                {(v.chapters || []).map((c, c$i) => (
                  <Fragment key={c$i}>
                    <span className="rail-bar" style={{ width: "34px", height: "4px", borderRadius: "2px", background: "currentColor", opacity: ".25" }}></span>
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <span className="mono rail-hint" style={{ opacity: ".7" }}>
                {"Scroll · drag · tap the bag"}
              </span>
              {" "}
            </div>
            {" "}
            <a href="#shop" ref={v.setHeroCta} className="pill hero-cta" style={{ position: "absolute", left: "50%", bottom: "60px", marginLeft: "-96px", background: "#1A1A1A", color: "#FBF8F3", opacity: "0", pointerEvents: "none" }}>
              {"Shop the coffee →"}
            </a>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="shop" className="sec" style={{ position: "relative", padding: "150px 64px 120px", background: "#1A1A1A" }}>
          {" "}
          <div className="sec-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "40px", marginBottom: "40px" }}>
            {" "}
            <h2 className="disp h-shop" style={{ margin: "0", fontSize: "138px" }}>
              {"Pick your"}
              <br />
              <span style={{ color: "#AA7F54" }}>
                {"bag."}
              </span>
            </h2>
            {" "}
            <div style={{ maxWidth: "380px", paddingBottom: "14px" }}>
              {" "}
              <p style={{ margin: "0 0 18px", fontSize: "18px", lineHeight: "1.6", color: "#CFC9C0" }}>
                {"One coffee: 100% Red Bourbon, fully washed, single origin. Three sizes. Hover a bag, then put it in yours."}
              </p>
              {" "}
              <p className="mono" style={{ margin: "0", color: "#8F8A82" }}>
                {"MTN MoMo · Airtel Money · Visa · Mastercard"}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="shop-grid" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignItems: "end", gap: "24px", height: "700px" }}>
            {" "}
            <div className="shop-line" aria-hidden="true" style={{ position: "absolute", left: "-64px", right: "-64px", bottom: "150px", height: "1px", background: "rgba(251,248,243,0.15)" }}></div>
            {" "}
            {(v.sizes || []).map((s, s$i) => (
              <Fragment key={s$i}>
                <div className="size-card" onPointerLeave={s.leave} onPointerEnter={s.enter} style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
                  {" "}
                  <div className="ghost disp" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "42%", transform: `translate(-50%,-50%) scale(${s.ghostSc})`, opacity: s.ghostOp, fontSize: "246px", color: "transparent", WebkitTextStroke: "2px rgba(170,127,84,0.6)", pointerEvents: "none" }}>
                    {s.ghost}
                  </div>
                  {" "}
                  <img className="bagimg" src="/images/bag.png" alt={`Boneza Coffee bag, ${s.size}`} draggable="false" style={{ position: "relative", height: `${s.h}px`, width: "auto", transform: s.lift, userSelect: "none" }} />
                  {" "}
                  <div className="size-row" style={{ height: "150px", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 6px 0" }}>
                    {" "}
                    <div>
                      {" "}
                      <p className="disp" style={{ margin: "0", fontSize: "46px", lineHeight: "1" }}>
                        {s.size}
                      </p>
                      {" "}
                      <p style={{ margin: "6px 0 0", fontSize: "15px", color: "#CFC9C0" }}>
                        {s.price}{" · "}{s.note}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <button type="button" onClick={s.add} className="pill" aria-label={`Add the ${s.size} bag`} style={{ background: s.btnBg, color: "#1A1A1A", minWidth: "120px", justifyContent: "center" }}>
                      {s.btn}
                    </button>
                    {" "}
                  </div>
                  {" "}
                </div>
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section aria-label="What is in the bag" style={{ position: "relative", padding: "60px 0 80px", background: "#1A1A1A", overflow: "hidden" }}>
          {" "}
          <div ref={v.setRow1} className="disp mq" aria-hidden="true" style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "189px", background: "url('/images/women-drying-beds.jpg') center/cover", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", willChange: "transform" }}>
            {"Red Bourbon ✺ Fully washed ✺ Lake Kivu ✺ 1,500–1,900 m ✺ Red Bourbon ✺ Fully washed ✺ Lake Kivu ✺ 1,500–1,900 m ✺ "}
          </div>
          {" "}
          <br />
          {" "}
          <div ref={v.setRow2} className="disp mq" aria-hidden="true" style={{ display: "inline-block", whiteSpace: "nowrap", fontSize: "189px", color: "transparent", WebkitTextStroke: "2px #AA7F54", willChange: "transform" }}>
            {"90% women ✺ Three generations ✺ Boneza, Rutsiro ✺ 90% women ✺ Three generations ✺ Boneza, Rutsiro ✺ "}
          </div>
          {" "}
          <p style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", margin: "0" }}>
            {"100% Red Bourbon, fully washed, grown at 1,500 to 1,900 metres above Lake Kivu in Boneza, Rutsiro. 90% of our farmers and workers are women; the farm is run by three generations of one family."}
          </p>
          {" "}
        </section>
        {" "}
        <section id="hands" className="hands" style={{ position: "relative", padding: "130px 0 120px", background: "#FBF8F3", color: "#1A1A1A", overflow: "hidden" }}>
          {" "}
          <div className="hands-head" style={{ padding: "0 64px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "40px" }}>
            {" "}
            <h2 className="disp h-hands" style={{ margin: "0", fontSize: "123px" }}>
              {"The hands"}
              <br />
              {"behind the "}
              <span style={{ color: "#AA7F54" }}>
                {"bag"}
              </span>
            </h2>
            {" "}
            <p style={{ margin: "0 0 14px", maxWidth: "420px", fontSize: "18px", lineHeight: "1.65", color: "#4A4540" }}>
              {"The Kubwimana family has grown coffee on the hills of Boneza for three generations. Today 90% of the people who farm and work with us are women. "}
              <span className="serif" style={{ fontSize: "24px", color: "#1A1A1A" }}>
                {"Drag the photos."}
              </span>
            </p>
            {" "}
          </div>
          {" "}
          <div onPointerDown={v.ringDown} onPointerEnter={v.ringEnter} onPointerLeave={v.bagLeave} className="ring-wrap" style={{ position: "relative", height: "640px", marginTop: "50px", perspective: "1600px", cursor: "grab", touchAction: "pan-y" }}>
            {" "}
            <div ref={v.setRing} className="ring" style={{ position: "absolute", left: "50%", top: "50%", width: "0", height: "0", transformStyle: "preserve-3d", "--rz": "470px" }}>
              {" "}
              {(v.photos || []).map((p, p$i) => (
                <Fragment key={p$i}>
                  <figure style={{ position: "absolute", left: "-170px", top: "-230px", width: "340px", height: "460px", margin: "0", borderRadius: "22px", overflow: "hidden", background: "#1A1A1A", boxShadow: "0 30px 60px rgba(26,26,26,0.25)", transform: `rotateY(${p.a}deg) translateZ(var(--rz))`, backfaceVisibility: "hidden" }}>
                    {" "}
                    <img src={p.src} alt={p.alt} draggable="false" style={{ width: "100%", height: "100%", objectFit: "cover", userSelect: "none" }} />
                    {" "}
                    <figcaption style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "60px 22px 20px", background: "linear-gradient(transparent, rgba(26,26,26,0.85))", color: "#FBF8F3" }}>
                      {" "}
                      <span className="mono" style={{ color: "#AA7F54" }}>
                        {p.n}
                      </span>
                      {" "}
                      <p style={{ margin: "6px 0 0", fontSize: "18px", fontWeight: "600", lineHeight: "1.3" }}>
                        {p.cap}
                      </p>
                      {" "}
                    </figcaption>
                    {" "}
                  </figure>
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="door" ref={v.setDoor} className="sec" style={{ position: "relative", padding: "140px 64px", background: "#AA7F54", color: "#1A1A1A", overflow: "hidden" }}>
          {" "}
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "60px", alignItems: "center" }}>
            {" "}
            <div>
              {" "}
              <p className="mono" style={{ margin: "0 0 24px" }}>
                {"Delivery · Kigali"}
              </p>
              {" "}
              <h2 className="disp h-door" style={{ margin: "0", fontSize: "164px" }}>
                {"At your"}
                <br />
                {"door in"}
                <br />
                <span style={{ color: "#FBF8F3" }}>
                  {"24 h."}
                </span>
              </h2>
              {" "}
              <p style={{ margin: "34px 0 0", maxWidth: "470px", fontSize: "19px", lineHeight: "1.6", fontWeight: "500" }}>
                {"Order today and your Boneza bag reaches you anywhere in Kigali within 24 hours. Rather collect it? Pick-up is free at KN 51 St, No. 11."}
              </p>
              {" "}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "30px" }}>
                {" "}
                <span className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3", cursor: "default" }}>
                  {"MTN MoMo"}
                </span>
                {" "}
                <span className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3", cursor: "default" }}>
                  {"Airtel Money"}
                </span>
                {" "}
                <span className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3", cursor: "default" }}>
                  {"Visa"}
                </span>
                {" "}
                <span className="pill" style={{ background: "#1A1A1A", color: "#FBF8F3", cursor: "default" }}>
                  {"Mastercard"}
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="door-photo" style={{ position: "relative", height: "760px" }}>
              {" "}
              <div style={{ position: "absolute", inset: "0", borderRadius: "28px", overflow: "hidden", transform: "rotate(2deg)", boxShadow: "0 40px 80px rgba(26,26,26,0.35)" }}>
                {" "}
                <img src="/images/bag-doorstep.jpg" alt="A Boneza Coffee bag and a takeaway cup on a doorstep in the morning sun" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {" "}
              </div>
              {" "}
              <img ref={v.setDropBag} className="drop-bag" src="/images/bag.png" alt="" aria-hidden="true" draggable="false" style={{ position: "absolute", right: "-40px", top: "-60px", height: "300px", transform: "translateY(-500px) rotate(-30deg)", filter: "drop-shadow(0 30px 30px rgba(26,26,26,0.4))" }} />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="trade" className="sec" style={{ position: "relative", padding: "140px 64px", background: "#1A1A1A" }}>
          {" "}
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
            {" "}
            <div className="stack" aria-hidden="true" style={{ position: "relative", height: "600px" }}>
              {" "}
              <span className="disp" style={{ position: "absolute", left: "50%", top: "0", transform: "translateX(-50%)", fontSize: "172px", color: "#AA7F54", whiteSpace: "nowrap" }}>
                {"10 kg+"}
              </span>
              {" "}
              <img src="/images/bag.png" alt="" style={{ position: "absolute", left: "50%", bottom: "30px", height: "380px", marginLeft: "-105px", transform: "translate(-130px,20px) rotate(-12deg)" }} />
              {" "}
              <img src="/images/bag.png" alt="" style={{ position: "absolute", left: "50%", bottom: "50px", height: "450px", marginLeft: "-124px", transform: "rotate(2deg)" }} />
              {" "}
              <img src="/images/bag.png" alt="" style={{ position: "absolute", left: "50%", bottom: "20px", height: "380px", marginLeft: "-105px", transform: "translate(140px,20px) rotate(11deg)" }} />
              {" "}
            </div>
            {" "}
            <div>
              {" "}
              <p className="mono" style={{ margin: "0 0 20px", color: "#AA7F54" }}>
                {"Wholesale"}
              </p>
              {" "}
              <h2 className="disp h-trade" style={{ margin: "0", fontSize: "107px" }}>
                {"For cafés,"}
                <br />
                {"hotels &"}
                <br />
                {"offices."}
              </h2>
              {" "}
              <p style={{ margin: "30px 0 0", maxWidth: "480px", fontSize: "18px", lineHeight: "1.65", color: "#CFC9C0" }}>
                {"Bulk orders of Boneza coffee start at 10 kg, straight from our washing station to your counter. [WHOLESALE PRICE LIST: TO CONFIRM WITH BONEZA]"}
              </p>
              {" "}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "32px" }}>
                {" "}
                <a href="mailto:info@bonezacoffee.com" className="pill" style={{ background: "#AA7F54", color: "#1A1A1A" }}>
                  {"info@bonezacoffee.com"}
                </a>
                {" "}
                <a href="https://wa.me/250788305492" className="pill" style={{ background: "transparent", color: "#FBF8F3", boxShadow: "inset 0 0 0 1.5px #FBF8F3" }}>
                  {"WhatsApp +250 788 305 492"}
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
        <footer className="foot" style={{ position: "relative", height: "560px", background: "#1A1A1A", overflow: "hidden", borderTop: "1px solid rgba(251,248,243,0.1)" }}>
          {" "}
          <div className="foot-cols" style={{ position: "relative", zIndex: "3", padding: "50px 64px 0", display: "flex", justifyContent: "space-between", gap: "30px", fontSize: "15px", lineHeight: "1.8", color: "#CFC9C0" }}>
            {" "}
            <span>
              <img src="/images/logo-light.png" alt="Boneza Coffee, flavours of our origin" style={{ display: "block", height: "120px", width: "auto", margin: "0 0 18px -6px" }} />
              {"KN 51 St, No. 11, Kigali"}
              <br />
              {"+250 788 305 492 · +250 786 399 657"}
            </span>
            {" "}
            <span style={{ textAlign: "right" }}>
              <span className="serif" style={{ display: "block", fontSize: "30px", color: "#FBF8F3", lineHeight: "1.2", marginBottom: "18px" }}>
                {"From the hills of Boneza"}
                <br />
                {"to your cup."}
              </span>
              <span style={{ display: "block" }}>
                {"info@bonezacoffee.com"}
                <br />
                <a href="https://www.instagram.com/bonezacoffee/">
                  {"Instagram"}
                </a>
                {" · "}
                <a href="https://www.linkedin.com/company/boneza-coffee/">
                  {"LinkedIn"}
                </a>
              </span>
            </span>
            {" "}
          </div>
          {" "}
          <img className="foot-bag" src="/images/bag.png" alt="" aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: "0", height: "420px", transform: "translate(-50%,-22%) rotate(4deg)", zIndex: "1" }} />
          {" "}
          <div className="disp foot-word" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-24px", textAlign: "center", fontSize: "380px", color: "#AA7F54", zIndex: "2", pointerEvents: "none" }}>
            {"Boneza"}
          </div>
          {" "}
        </footer>
        {" "}
      </div>
      </>
    );
  }

  constructor(props) {
    super(props);
    this.state = { cart: 0, added: -1, demo: false, hover: -1, narrow: false, menu: false };
    this.t = 0; this.mx = 0; this.my = 0; this.spin = 0; this.spinV = 0; this.ring = 0; this.ringV = 0.0025;
    this.taps = []; this.vel = 0; this.lastY = 0; this.m1 = 0; this.m2 = 0;
    const R = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    this.beans = Array.from({ length: 150 }, (_, i) => ({ a: R(i), b: R(i + 500), c: R(i + 900), d: R(i + 1300) }));
    this.cherries = Array.from({ length: 16 }, (_, i) => ({ a: R(i + 70), b: R(i + 170), c: R(i + 270) }));
  }
  componentDidMount() {
    // Escape closes the phone menu wherever the focus is.
    this.onMenuKey = (e) => { if (e.key === 'Escape' && this.state.menu) this.setState({ menu: false }); };
    document.addEventListener('keydown', this.onMenuKey);
    this.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.onUpG = () => { setTimeout(() => { this.drag = null; }, 0); };
    this.onMoveG = (e) => {
      if (!this.drag) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) { this.drag = null; return; }
      const dx = e.clientX - this.drag.x; this.drag.x = e.clientX;
      if (this.drag.kind === 'bag') { this.spin += dx * 0.5; this.spinV = dx * 0.5; }
      else { this.ring += dx * 0.004; this.ringV = dx * 0.004; }
    };
    window.addEventListener('pointermove', this.onMoveG, { passive: true });
    window.addEventListener('pointerup', this.onUpG);
    window.addEventListener('pointercancel', this.onUpG);
    window.addEventListener('blur', this.onUpG);
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.t += dt;
      this.frame(dt);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
    this.runSplash();
    // real 3D pouch (three.js); the photo bag stays as fallback until it is ready
    try { import('three').then((T) => this.initGL(T)).catch(() => {}); } catch (e) {}
  }
  componentWillUnmount() {
    document.removeEventListener('keydown', this.onMenuKey);
    cancelAnimationFrame(this.raf);
    cancelAnimationFrame(this.splashRaf);
    // Leaving mid-splash must give scrolling back.
    if (this.splashOn) { document.documentElement.style.overflow = this.splashPrevOv || ''; this.splashOn = false; }
    if (this.gl) { try { this.gl.R.dispose(); } catch (e) {} this.gl = null; }
    window.removeEventListener('pointermove', this.onMoveG);
    window.removeEventListener('pointerup', this.onUpG);
    window.removeEventListener('pointercancel', this.onUpG);
    window.removeEventListener('blur', this.onUpG);
  }
  runSplash() {
    const c = this.splashC; if (!c) return;
    if (this.reduce || (window.scrollY || 0) > 20 || window.innerHeight > 1500) { c.style.display = 'none'; this.splashOn = false; return; }
    this.splashOn = true;
    const de = document.documentElement, prevOv = de.style.overflow; this.splashPrevOv = prevOv; de.style.overflow = 'hidden';
    const ctx = c.getContext('2d');
    const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), sm = (x) => x * x * (3 - 2 * x), lerp = (a, b, k) => a + (b - a) * k;
    let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const tailD = Array.from({ length: 12 }, () => ({ u: rnd() * 1.4, v: 0.3 + rnd() * 0.7, s: 0.05 + rnd() * 0.08, j: rnd() - 0.5 }));
    const ringD = Array.from({ length: 34 }, () => ({ a: rnd() * Math.PI * 2, v: 0.25 + rnd() * 0.6, s: 0.06 + rnd() * 0.12, d: rnd() * 0.25 }));
    const K = [[1.16, .157], [1.24, .383], [1.32, .436], [1.40, .523], [1.48, .575], [1.56, .784], [1.64, .871], [1.80, 1.08], [2.05, 1.40]];
    const knot = (t) => { for (let i = 0; i < K.length - 1; i++) { if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], seg(t, K[i][0], K[i + 1][0])); } return K[K.length - 1][1]; };
    const bands = [[1, 0, '#2B160A'], [0.86, -0.03, '#5A3216'], [0.5, -0.1, '#94602F'], [0.14, -0.24, 'rgba(255,230,196,.9)']];
    const logo = new Image(); logo.src = '/images/logo-color.png';
    const normals = (P, closed) => P.map((p, i) => {
      const a = P[closed ? (i - 1 + P.length) % P.length : Math.max(0, i - 1)], b = P[closed ? (i + 1) % P.length : Math.min(P.length - 1, i + 1)];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l];
    });
    const band = (P, Wd, closed, maxW) => {
      const N = normals(P, closed), L = P.length, pt = (i, sc, sh, sg) => { const o = sg * Wd[i] / 2 * sc + sh * Wd[i]; return [P[i][0] + N[i][0] * o, P[i][1] + N[i][1] * o]; };
      bands.forEach(([sc, sh, col], bi) => {
        ctx.beginPath();
        for (let i = 0; i < L; i++) { const q = pt(i, sc, sh, 1); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
        if (closed) { ctx.closePath(); for (let i = 0; i < L; i++) { const q = pt(i, sc, sh, -1); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.closePath(); }
        else { for (let i = L - 1; i >= 0; i--) { const q = pt(i, sc, sh, -1); ctx.lineTo(q[0], q[1]); } ctx.closePath(); }
        if (bi === 0) { ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 0.35 * maxW; }
        ctx.fillStyle = col; ctx.fill(closed ? 'evenodd' : 'nonzero'); ctx.shadowBlur = 0;
      });
    };
    const blob = (x, y, r, ang, a) => {
      if (r <= 0.3) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang);
      ctx.fillStyle = '#5A3216'; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.35, r, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,236,206,.85)'; ctx.beginPath(); ctx.arc(-0.3 * r, -0.32 * r, 0.28 * r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    };
    let t0 = null, first = true;
    const draw = (now) => {
      if (t0 == null) t0 = now;
      const t = (now - t0) / 1000;
      if (t > 1.16) this.splashHand = true;
      if (t >= 2.05 || !this.splashC) { c.style.display = 'none'; de.style.overflow = prevOv; this.splashOn = false; this.splashHand = true; return; }
      const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      if (first) { c.style.background = 'transparent'; first = false; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, diag = Math.hypot(W, H) / 2, m = Math.min(W, H), Rd = Math.min(Math.max(W * 0.06, m * 0.09), m * 0.11);
      const R = t < 1.16 ? 1.5 * Rd : Math.max(1.5 * Rd, knot(t) * diag);
      const ringW = t < 1.16 ? 0 : lerp(0.5 * Rd, diag * lerp(0.12, 0.19, seg(t, 1.24, 1.9)), seg(t, 1.16, 1.24));
      const S = R / (1.5 * Rd);
      // dark screen, opened by the ring
      const bgA = 1 - sm(seg(t, 1.22, 1.55));
      ctx.fillStyle = '#1A1A1A'; ctx.fillRect(0, 0, W, H);
      const vg = ctx.createRadialGradient(cx, cy, 0.3 * diag, cx, cy, diag); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'destination-out';
      if (t >= 1.16) { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx, cy, Math.max(0, R - ringW * 0.3), 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(0,0,0,' + (1 - bgA) + ')'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      // the coffee drop, with the Boneza mark in it
      const dA = sm(seg(t, 0, 0.25)) * (1 - sm(seg(t, 1.16, 1.26)));
      if (dA > 0) {
        ctx.save(); ctx.globalAlpha = dA; if (t < 0.25) ctx.filter = 'blur(' + ((1 - t / 0.25) * 10 * dpr) + 'px)';
        ctx.beginPath(); ctx.arc(cx, cy, Rd, 0, Math.PI * 2); ctx.clip();
        const rg = ctx.createRadialGradient(cx - 0.3 * Rd, cy - 0.35 * Rd, 0.1 * Rd, cx, cy, Rd);
        rg.addColorStop(0, '#E8C08C'); rg.addColorStop(0.75, '#A36F3E'); rg.addColorStop(1, '#4A2A14'); ctx.fillStyle = rg; ctx.fillRect(cx - Rd, cy - Rd, 2 * Rd, 2 * Rd);
        if (logo.complete && logo.naturalWidth) { const lw = 1.5 * Rd, lh = lw * logo.naturalHeight / logo.naturalWidth; ctx.globalAlpha = dA * 0.9; ctx.drawImage(logo, cx - lw / 2, cy - lh / 2, lw, lh); }
        ctx.restore(); ctx.save(); ctx.globalAlpha = dA * 0.8; ctx.strokeStyle = 'rgba(255,226,180,.7)'; ctx.lineWidth = Math.max(1, 0.04 * Rd);
        ctx.beginPath(); ctx.arc(cx, cy, Rd * 0.97, 0.95 * Math.PI, 1.6 * Math.PI); ctx.stroke(); ctx.restore();
      }
      // the stream: falls in over the top and spirals round the drop
      const PHI0 = -Math.PI / 2 - 0.7, UEND = 3.05 * Math.PI + 0.4;
      const spR = (u) => Rd * (1.45 + 3.4 * Math.exp(-u / 1.5)) * S;
      const thick = (1 + 0.55 * seg(t, 1.0, 1.2)) * Math.pow(S, 0.55);
      const spW = (u) => Rd * (0.16 + 0.4 * sm(Math.min(1, Math.max(0, (u - 0.8 * Math.PI - 0.4) / (1.6 * Math.PI))))) * thick;
      const sA = 1 - sm(seg(t, 1.24, 1.5));
      if (t > 0.42 && sA > 0) {
        const head = t < 0.52 ? lerp(-1.2, 0, seg(t, 0.42, 0.52)) : UEND * Math.pow(seg(t, 0.52, 1.18), 1.1);
        const tail = lerp(-1.2, 1.1 * Math.PI + 0.4, sm(seg(t, 0.95, 1.35)));
        if (head > tail + 0.05) {
          const n = Math.max(10, Math.ceil((head - tail) / 0.03)), P = [], Wd = []; let mw = 0;
          for (let i = 0; i <= n; i++) {
            const u = tail + (head - tail) * i / n, ph = PHI0 - u, r = spR(u);
            const tw = t > 0.95 ? sm(Math.min(1, Math.max(0, (u - tail) / 0.5))) : 1, hw = 0.75 + 0.25 * sm(Math.min(1, Math.max(0, (head - u) / 0.25)));
            const w = spW(u) * Math.max(0.35, tw * hw); mw = Math.max(mw, w);
            P.push([cx + Math.cos(ph) * r, cy + Math.sin(ph) * r]); Wd.push(w);
          }
          ctx.save(); ctx.globalAlpha = sA; band(P, Wd, false, mw);
          const hp = P[P.length - 1], hwid = Wd[Wd.length - 1]; ctx.fillStyle = '#5A3216'; ctx.beginPath(); ctx.arc(hp[0], hp[1], 0.55 * hwid, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      const kT = seg(t, 0.95, 1.5);
      if (kT > 0 && kT < 1) tailD.forEach((d) => { const ph = PHI0 - d.u + 0.3 * d.j, r = spR(d.u) + Rd * d.v * 2.5 * kT; blob(cx + Math.cos(ph) * r, cy + Math.sin(ph) * r + 1.6 * Rd * kT * kT, Rd * d.s * (1 - 0.6 * kT), ph, 1 - kT); });
      // the ring bursts outward, the page shows inside it
      if (t >= 1.12) {
        const P = [], Wd = []; let mw = 0;
        for (let i = 0; i < 140; i++) { const ph = i / 140 * Math.PI * 2, r = R * (1 + 0.05 * Math.sin(3 * ph + 5 * t) + 0.025 * Math.sin(5 * ph - 3.2 * t)), w = Math.max(0.5 * Rd, ringW) * (1 + 0.22 * Math.sin(2 * ph + 1.3 + 2 * t)); mw = Math.max(mw, w); P.push([cx + Math.cos(ph) * r, cy + Math.sin(ph) * r]); Wd.push(w); }
        ctx.save(); ctx.globalAlpha = seg(t, 1.12, 1.16); band(P, Wd, true, mw); ctx.restore();
        ringD.forEach((d) => { const k = Math.min(1, Math.max(0, (t - 1.2 - 0.5 * d.d) / 0.7)); if (k <= 0 || k >= 1) return; const r = R + ringW / 2 + diag * d.v * k * 0.6; blob(cx + Math.cos(d.a) * r, cy + Math.sin(d.a) * r, Rd * d.s * (1 - 0.5 * k) * Math.pow(S, 0.3), d.a, 1); });
      }
      this.splashRaf = requestAnimationFrame(draw);
    };
    this.splashRaf = requestAnimationFrame(draw);
  }
  storyP(dt) {
    const raw = this.progress();
    if (this.reduce || this.ps == null) this.ps = raw;
    else this.ps += (raw - this.ps) * (1 - Math.exp(-dt * 1000 / 120));
    // flat where people read: each of the five chapters holds still around its words, and moves fast between them
    const n = 5, x = Math.min(1, Math.max(0, this.ps)) * n, i = Math.min(n - 1, Math.floor(x)), u = x - i, d = 2 * u - 1;
    return (i + 0.5 + 0.5 * Math.sign(d) * Math.pow(Math.abs(d), 1.8)) / n;
  }
  initGL(T) {
    if (!this.glC || !this.stage || this.gl) return;
    let R;
    try { R = new T.WebGLRenderer({ canvas: this.glC, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return; }
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    R.setClearColor(0x000000, 0);
    R.outputColorSpace = T.SRGBColorSpace;
    R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1;
    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(30, 1, 50, 6000); cam.position.set(0, 0, 1400);
    // studio reflections: a dim room with two softboxes and a warm strip
    const pm = new T.PMREMGenerator(R), es = new T.Scene();
    es.add(new T.Mesh(new T.SphereGeometry(60, 24, 12), new T.MeshBasicMaterial({ color: 0x1c1916, side: T.BackSide })));
    const soft = (w, h, x, y, z, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); };
    soft(34, 16, -24, 26, 26, 0xffffff, 3); soft(8, 40, 36, 4, -20, 0xffd3a6, 1.4); soft(50, 6, 0, -34, 18, 0x8a6a50, 0.8);
    scene.environment = pm.fromScene(es, 0.03).texture; pm.dispose();
    scene.add(new T.AmbientLight(0xffffff, 0.35));
    const key = new T.DirectionalLight(0xfff2e4, 2.4); key.position.set(-600, 700, 900); scene.add(key);
    const rim = new T.DirectionalLight(0xffc48f, 1.6); rim.position.set(800, 250, -700); scene.add(rim);
    const fill = new T.DirectionalLight(0xffffff, 0.6); fill.position.set(500, -300, 800); scene.add(fill);
    // pouch measurements, in page pixels at scale 1
    const W = 236, D = 120, Y0 = -264, Y1 = 238, HB = Y1 - Y0;
    const sm = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
    const half = (v, open) => { const tp = sm(0.6, 1, v); return D / 2 + (2.5 + open * D * 0.3 - D / 2) * tp; };
    const grid = (na, nb, fn) => {
      const g = new T.BufferGeometry(), n = (na + 1) * (nb + 1);
      const pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = [];
      for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) { const k = j * (na + 1) + i; uv[k * 2] = i / na; uv[k * 2 + 1] = j / nb; }
      for (let j = 0; j < nb; j++) for (let i = 0; i < na; i++) {
        const a = j * (na + 1) + i, b = a + 1, c = a + na + 1, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
      g.setIndex(idx); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2));
      const o = [0, 0, 0];
      g.fill = (open) => {
        for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) { fn(i / na, j / nb, open, o); pos.set(o, (j * (na + 1) + i) * 3); }
        g.attributes.position.needsUpdate = true; g.computeVertexNormals();
      };
      g.fill(0); return g;
    };
    const bulge = (u, v) => 10 * Math.sin(Math.PI * u) * Math.pow(Math.sin(Math.PI * Math.min(1, v * 1.04)), 0.5) * (1 - 0.6 * sm(0.6, 1, v));
    const crease = (s, v) => (5 + 24 * sm(0.55, 1, v)) * (1 - Math.abs(2 * s - 1));
    const geos = [
      grid(28, 64, (u, v, op, o) => { o[0] = -W / 2 + u * W; o[1] = Y0 + v * HB; o[2] = half(v, op) + bulge(u, v); }),
      grid(28, 64, (u, v, op, o) => { o[0] = W / 2 - u * W; o[1] = Y0 + v * HB; o[2] = -half(v, op) - bulge(u, v); }),
      grid(12, 64, (s, v, op, o) => { const h = half(v, op); o[0] = W / 2 - crease(s, v); o[1] = Y0 + v * HB; o[2] = h - 2 * h * s; }),
      grid(12, 64, (s, v, op, o) => { const h = half(v, op); o[0] = -W / 2 + crease(s, v); o[1] = Y0 + v * HB; o[2] = -h + 2 * h * s; }),
      grid(8, 6, (u, s, op, o) => { o[0] = -W / 2 + u * W; o[1] = Y0; o[2] = -D / 2 + s * D; }),
      grid(8, 6, (u, s, op, o) => { const h = half(1, op) * 0.96; o[0] = -W / 2 + 4 + u * (W - 8); o[1] = Y1 - 0.5; o[2] = h - 2 * h * s; })
    ];
    const dark = new T.MeshPhysicalMaterial({ color: 0x262321, roughness: 0.55, metalness: 0, clearcoat: 0.18, clearcoatRoughness: 0.5 });
    const front = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0, clearcoat: 0.12, clearcoatRoughness: 0.55, emissive: 0xffffff, emissiveIntensity: 0.2 });
    const inside = new T.MeshBasicMaterial({ color: 0x0b0908 });
    const model = new T.Group(); model.rotation.order = 'ZYX';
    const mats = [front, dark, dark, dark, dark, inside];
    geos.forEach((g, i) => model.add(new T.Mesh(g, mats[i])));
    model.children[5].visible = false;
    // crimped top seal, the piece that tears off
    const sealM = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.45, clearcoat: 0.3, transparent: true, emissive: 0xffffff, emissiveIntensity: 0.12 });
    const sealSide = new T.MeshPhysicalMaterial({ color: 0x1f1d1c, roughness: 0.5, transparent: true });
    const seal = new T.Mesh(new T.BoxGeometry(W + 2, 30, 7), [sealSide, sealSide, sealSide, sealSide, sealM, sealM]);
    const pivot = new T.Group(); pivot.add(seal); seal.position.set(W * 0.3, 15, 0); model.add(pivot);
    scene.add(model);
    // textures cut from Boneza's own bag photo: the front face and the seal strip
    const img = new Image();
    img.onload = () => {
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const cut = (x0, y0, x1, y1, w, h) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
        g.fillStyle = '#2a2726'; g.fillRect(0, 0, w, h);
        g.drawImage(img, x0 * iw, y0 * ih, (x1 - x0) * iw, (y1 - y0) * ih, 0, 0, w, h);
        const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t;
      };
      const ft = cut(0.02, 0.055, 0.765, 0.955, 512, 1024), st = cut(0.15, 0.006, 0.86, 0.05, 512, 32);
      front.map = ft; front.emissiveMap = ft; front.needsUpdate = true;
      sealM.map = st; sealM.emissiveMap = st; sealM.needsUpdate = true;
      if (this.gl) { this.gl.ready = true; if (this.bag) this.bag.classList.add('gl-on'); }
    };
    img.src = '/images/bag.png';
    this.gl = { T, R, scene, cam, model, geos, pivot, sealM, sealSide, W, Y1, open: 0, w: 0, h: 0, ready: false };
  }
  glFrame(x, y, rz, ry, rx, s, top) {
    const G = this.gl; if (!G || !G.ready || !this.stage) return;
    if (this.hero && this.hero.getBoundingClientRect().bottom < 0) return;
    const w = this.stage.clientWidth, h = this.stage.clientHeight;
    if (w !== G.w || h !== G.h) {
      G.w = w; G.h = h; G.R.setSize(w, h, false);
      G.cam.aspect = w / Math.max(1, h); G.cam.fov = 2 * Math.atan(h / 2 / 1400) * 180 / Math.PI; G.cam.updateProjectionMatrix();
    }
    const r = Math.PI / 180;
    G.model.position.set(x, -y, 0);
    G.model.rotation.set(-rx * r, ry * r, -rz * r, 'ZYX');
    G.model.scale.setScalar(s);
    if (Math.abs(top - G.open) > 0.004 || (top === 0 && G.open !== 0) || (top === 1 && G.open !== 1)) {
      G.open = top; G.geos.forEach((g) => g.fill(top)); G.model.children[5].visible = top > 0.02;
    }
    G.pivot.position.set(-G.W * 0.3 + top * 40, G.Y1 + top * 150, 0);
    G.pivot.rotation.z = -top * 28 * r;
    const so = 1 - this.sm(0.6, 1, top); G.sealM.opacity = so; G.sealSide.opacity = so; G.pivot.visible = so > 0.01;
    G.R.render(G.scene, G.cam);
  }
  sm(a, b, x) { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }
  lerp(a, b, k) { return a + (b - a) * k; }
  mix(a, b, k) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',') + ')';
  }
  progress() {
    if (this.state.demo) { if (this.reduce) return 0; const c = (this.t / 22) % 1; return c < 0.92 ? c / 0.92 : 1; }
    const el = this.hero; if (!el) return 0;
    const r = el.getBoundingClientRect(), H = this.stage ? this.stage.clientHeight : 900;
    return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - H)));
  }
  bagPose(p) {
    const K = [
      [0, 0, 10, 1, -5, -14, 0, -18], [0.1, 0, 10, 1, -5, -14, 0, -18],
      [0.3, 330, 0, 0.92, 9, 24, 0, -30], [0.5, -320, 0, 0.92, -7, -26, 0, 16],
      [0.66, 0, 50, 1.06, 0, 0, 0, -8], [0.76, 0, 50, 1.06, 0, 0, 1, -8],
      [0.88, 300, -170, 0.85, -118, 0, 1, 0], [1, 300, -170, 0.85, -118, 0, 1, 0]
    ];
    let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
    const A = K[i], B = K[i + 1], k = this.sm(A[0], B[0], p);
    return { x: this.lerp(A[1], B[1], k), y: this.lerp(A[2], B[2], k), s: this.lerp(A[3], B[3], k), rz: this.lerp(A[4], B[4], k), ry: this.lerp(A[5], B[5], k), top: this.lerp(A[6], B[6], k), gry: this.lerp(A[7], B[7], k) };
  }
  frame(dt) {
    const demo = window.innerHeight > 1500;
    if (demo !== this.state.demo) this.setState({ demo: demo });
    const vh = demo ? 900 : Math.max(560, Math.min(1000, window.innerHeight));
    if (this.stage && this.stage.style.height !== vh + 'px') this.stage.style.height = vh + 'px';
    const vw = window.innerWidth || 1440;
    this.narrow = vw <= 700;
    if (this.narrow !== this.state.narrow) this.setState({ narrow: this.narrow });
    const fit = Math.min(1, vh / 900, this.narrow ? vw / 640 : 1);
    const kx = Math.min(1, vw / 1300);
    const p = this.storyP(dt), t = this.reduce ? 0 : this.t;
    const ch = Math.min(4, Math.floor(p * 5));
    const bgs = ['#FBF8F3', '#AA7F54', '#A3825D', '#1A1A1A', '#FBF8F3'];
    const f = p * 5 - 0.5, i0 = Math.max(0, Math.min(3, Math.floor(f))), kf = this.sm(0.35, 0.65, f - i0);
    if (this.bg) this.bg.style.background = f < 0 ? bgs[0] : this.mix(bgs[i0], bgs[i0 + 1], kf);
    if (this.stage) this.stage.style.color = ch === 3 ? '#FBF8F3' : '#1A1A1A';
    if (this.words) {
      const ws = this.words.children;
      for (let i = 0; i < ws.length; i++) {
        const d = (p - (i + 0.5) / 5) * 5;
        ws[i].style.opacity = Math.max(0, 1 - Math.abs(d) * 1.6);
        ws[i].style.transform = 'translateY(-50%) translateX(' + (-d * 220 * kx) + 'px) scale(' + (1 + Math.max(0, -d) * 0.25) + ')';
      }
    }
    if (this.frontWord) { this.frontWord.style.opacity = 1 - this.sm(0.08, 0.16, p); this.frontWord.style.transform = 'translateY(' + (p * 600) + 'px)'; }
    if (this.copy) { const cs = this.copy.children; for (let i = 0; i < cs.length; i++) { cs[i].style.opacity = i === ch ? 1 : 0; cs[i].style.transform = 'translateY(' + (i === ch ? 0 : (i < ch ? -24 : 24)) + 'px)'; } }
    if (this.rail && this.rail.children[1]) { const bars = this.rail.children[1].children; for (let i = 0; i < bars.length; i++) bars[i].style.opacity = i <= ch ? 1 : 0.25; }
    if (this.alt) { const m = Math.round(this.lerp(1460, 1900, this.sm(0.05, 0.35, p)) / 10) * 10; this.alt.textContent = m.toLocaleString('en-US') + ' M'; }
    if (this.heroCta) { const o = this.sm(0.9, 0.97, p); this.heroCta.style.opacity = o; this.heroCta.style.pointerEvents = o > 0.5 ? 'auto' : 'none'; }
    const P = this.bagPose(p);
    if (!this.drag) { this.spinV *= 0.92; this.spin += this.spinV; this.spin *= 0.96; }
    const bob = Math.sin(t * 1.3) * 10 * (1 - P.top * 0.6);
    // intro: one and a half turns as the page opens, easing out into the resting pose
    // starts once the 3D bag is ready (or after 2.5 s on the photo fallback), so it never plays half-hidden
    const now = performance.now() / 1000;
    if (this.mountAt == null) this.mountAt = now;
    if (this.introAt == null && (!this.splashOn || this.splashHand) && ((this.gl && this.gl.ready) || now - this.mountAt > 2.5)) this.introAt = now;
    const ik = this.reduce ? 1 : (this.introAt == null ? 0 : Math.min(1, Math.max(0, (now - this.introAt - 0.15) / 2.2)));
    const ie = 1 - Math.pow(1 - ik, 3);
    const ry = P.ry + this.mx * 22 * ie + this.spin - (1 - ie) * 540, rx = -this.my * 10 * ie + Math.sin(t * 0.9) * 2;
    const lift = (1 - ie) * 70, grow = 0.82 + 0.18 * ie;
    if (this.bag) this.bag.style.transform = 'translate3d(' + (P.x * kx) + 'px,' + (P.y * fit + bob * fit + lift * fit) + 'px,0) rotateZ(' + P.rz + 'deg) rotateY(' + ry + 'deg) rotateX(' + rx + 'deg) scale(' + (P.s * fit * grow) + ')';
    if (this.bagBack) this.bagBack.style.opacity = 1 - P.top;
    if (this.gl) this.glFrame(P.x * kx, P.y * fit + bob * fit + lift * fit, P.rz, ry - P.ry + P.gry, rx, P.s * fit * grow, P.top);
    if (this.sheen) this.sheen.style.backgroundPosition = (50 + ry * 1.5) + '% 0';
    if (this.bagTop) { const k = P.top; this.bagTop.style.transform = 'translate(' + (k * 40) + 'px,' + (-k * 150) + 'px) rotate(' + (k * 28) + 'deg)'; this.bagTop.style.opacity = 1 - this.sm(0.6, 1, k); }
    if (this.shadow) this.shadow.style.opacity = 1 - this.sm(0.78, 0.86, p);
    this.drawParticles(p, Object.assign({}, P, { x: P.x * kx, y: (P.y + bob) * fit, s: P.s * fit }));
    const y = window.scrollY || 0; this.vel = this.vel * 0.9 + (y - this.lastY) * 0.1; this.lastY = y;
    const sp = this.reduce ? 0 : 60 + Math.min(900, Math.abs(this.vel) * 40);
    this.m1 -= sp * dt; this.m2 += sp * dt;
    const sk = Math.max(-12, Math.min(12, this.vel * 0.4));
    if (this.row1) { const w = this.row1.scrollWidth / 2 || 1; const x = ((this.m1 % w) + w) % w; this.row1.style.transform = 'translateX(' + (-x) + 'px) skewX(' + (-sk) + 'deg)'; }
    if (this.row2) { const w = this.row2.scrollWidth / 2 || 1; const x = ((this.m2 % w) + w) % w; this.row2.style.transform = 'translateX(' + (x - w) + 'px) skewX(' + sk + 'deg)'; }
    const dragRing = this.drag && this.drag.kind === 'ring';
    if (this.narrow) {
      // phones: rest on one photo, then turn to the next; after a drag, settle on the nearest
      const step = Math.PI / 3;
      if (dragRing) { this.ringT = null; this.ringHold = this.t; }
      else {
        if (this.ringT == null) this.ringT = Math.round(this.ring / step) * step;
        if (!this.reduce && this.t - (this.ringHold || 0) > 3.2) { this.ringT -= step; this.ringHold = this.t; }
        this.ring += (this.ringT - this.ring) * Math.min(1, dt * 5);
      }
    } else if (!dragRing) { this.ringV = this.ringV * 0.95 + (this.reduce ? 0 : 0.0025) * 0.05; this.ring += this.ringV; }
    if (this.ringEl) this.ringEl.style.transform = 'translateZ(' + (this.narrow ? -340 : -470) + 'px) rotateY(' + (this.ring * 57.3) + 'deg)';
    if (this.dropBag && this.door) {
      const r = this.door.getBoundingClientRect();
      const wh = window.innerHeight;
      const k = this.state.demo ? (this.reduce ? 1 : this.sm(0, 1, (this.t % 6) / 1.2)) : this.sm(0, 0.45, (wh - r.top) / wh);
      const k2 = k < 1 ? k * k : 1;
      this.dropBag.style.transform = 'translateY(' + ((1 - k2) * -500) + 'px) rotate(' + (-30 * (1 - k) + 8 * k) + 'deg)';
    }
  }
  setupCanvas(c) {
    if (!c) return null;
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight;
    if (!W || !H) return null;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    return { g: g, W: W, H: H };
  }
  bean(g, x, y, s, rot, alpha) {
    if (alpha <= 0.01) return;
    g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = alpha;
    const w = 12 * s, h = 17 * s;
    const gr = g.createRadialGradient(-w * 0.3, -h * 0.35, w * 0.1, 0, 0, h * 1.1);
    gr.addColorStop(0, '#9A6A48'); gr.addColorStop(0.5, '#5B3320'); gr.addColorStop(1, '#24120A');
    g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(20,10,5,0.8)'; g.lineWidth = Math.max(1, w * 0.16);
    g.beginPath(); g.moveTo(0, -h * 0.82); g.bezierCurveTo(w * 0.45, -h * 0.25, -w * 0.45, h * 0.25, 0, h * 0.82); g.stroke();
    g.restore();
  }
  cherry(g, x, y, s, rot, tone) {
    // a coffee cherry: small oval drupe, deep wine red, dark navel at the tip, a short woody nub
    const r = 15 * s; if (r < 0.5) return;
    const pal = tone === 1 ? ['#E0703A', '#B5481F', '#5A1E08'] : (tone === 2 ? ['#9E2234', '#6E0F1E', '#2A0409'] : ['#C43246', '#8E1428', '#3A0610']);
    g.save(); g.translate(x, y); g.rotate(rot || 0);
    const rx = r * 0.82, ry = r;
    const gr = g.createRadialGradient(-rx * 0.35, -ry * 0.4, r * 0.08, 0, 0, r * 1.1);
    gr.addColorStop(0, pal[0]); gr.addColorStop(0.45, pal[1]); gr.addColorStop(1, pal[2]);
    g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
    // faint seam down the side, like the two halves of the bean inside
    g.strokeStyle = 'rgba(30,0,6,0.28)'; g.lineWidth = Math.max(0.6, r * 0.06);
    g.beginPath(); g.moveTo(rx * 0.1, -ry * 0.85); g.quadraticCurveTo(rx * 0.32, 0, rx * 0.1, ry * 0.85); g.stroke();
    // soft waxy highlight
    g.fillStyle = 'rgba(255,235,235,0.35)'; g.beginPath(); g.ellipse(-rx * 0.38, -ry * 0.4, rx * 0.22, ry * 0.13, -0.5, 0, Math.PI * 2); g.fill();
    // the navel (dried flower end) at the bottom tip
    g.fillStyle = '#2A1410'; g.beginPath(); g.ellipse(0, ry * 0.84, rx * 0.2, ry * 0.11, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(120,80,60,0.7)'; g.beginPath(); g.arc(0, ry * 0.84, Math.max(0.5, rx * 0.07), 0, Math.PI * 2); g.fill();
    // short woody nub where it joins the branch
    g.fillStyle = '#5B6B2E'; g.beginPath(); g.ellipse(0, -ry * 0.97, rx * 0.16, ry * 0.08, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  leaf(g, x, y, s, rot) {
    // a glossy coffee leaf: long, pointed, wavy edge, pale midrib
    const L = 56 * s, W = 18 * s; if (L < 2) return;
    g.save(); g.translate(x, y); g.rotate(rot);
    const gr = g.createLinearGradient(0, -W, 0, W);
    gr.addColorStop(0, '#4C7A34'); gr.addColorStop(0.5, '#2E5A22'); gr.addColorStop(1, '#1B3A14');
    g.fillStyle = gr; g.beginPath(); g.moveTo(-L, 0);
    g.bezierCurveTo(-L * 0.55, -W * 1.2, L * 0.35, -W * 1.05, L, 0);
    g.bezierCurveTo(L * 0.35, W * 1.1, -L * 0.5, W * 1.15, -L, 0); g.fill();
    g.strokeStyle = 'rgba(200,225,170,0.55)'; g.lineWidth = Math.max(0.6, s * 1.1);
    g.beginPath(); g.moveTo(-L * 0.95, 0); g.quadraticCurveTo(0, -W * 0.12, L * 0.92, 0); g.stroke();
    g.strokeStyle = 'rgba(200,225,170,0.25)'; g.lineWidth = Math.max(0.5, s * 0.6);
    for (let k = -3; k <= 3; k++) { if (!k) continue; const px = k * L * 0.22; g.beginPath(); g.moveTo(px, 0); g.lineTo(px + L * 0.14, (k % 2 ? -1 : 1) * W * 0.7); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(-L * 0.2, -W * 0.4, L * 0.4, W * 0.18, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  drawParticles(p, P) {
    const B = this.setupCanvas(this.backC), F = this.setupCanvas(this.frontC);
    if (!B || !F) return;
    const W = F.W, H = F.H, cx = W / 2 + P.x, cy = H / 2 + P.y, fov = 900, fs = P.s, tt = this.reduce ? 0 : this.t;
    const items = [];
    const ko = this.sm(0.38, 0.46, p) * (1 - this.sm(0.58, 0.64, p));
    if (ko > 0.01) this.cherries.forEach((c, ci) => {
      // clusters of 3 cherries, as they grow along the branch
      const ang = c.a * 6.283 + tt * (0.35 + c.c * 0.3) + p * 8;
      const rad = (260 + c.b * 150) * fs, yy = (c.c - 0.5) * 460 * fs;
      const z = Math.sin(ang) * rad * ko, sc = fov / (fov - z);
      const bx = cx + Math.cos(ang) * rad * ko * sc, by = cy + yy * ko * sc, bs = sc * (0.85 + c.b * 0.4) * ko;
      const tone = ci % 7 === 3 ? 1 : (ci % 3 === 0 ? 2 : 0);
      if (ci % 4 === 0) items.push({ z: z - 1, kind: 'l', x: bx - 20 * bs, y: by - 14 * bs, s: bs, rot: c.c * 6.283 + tt * 0.3 });
      [[0, 0], [21, -7], [8, 18]].forEach((o, j) => items.push({ z: z + j * 0.1, kind: 'c', x: bx + o[0] * bs, y: by + o[1] * bs, s: bs * (1 - j * 0.08), rot: (c.a - 0.5) * 1.2 + j * 0.5, tone: j === 2 && tone === 0 ? 2 : tone }));
    });
    const tb = (p - 0.7) / 0.1;
    if (tb > 0 && p < 0.84) {
      const fade = 1 - this.sm(0.78, 0.84, p);
      const ox = W / 2 + P.x, oy = H / 2 + P.y - 246 * P.s;
      this.beans.forEach((b) => {
        const T = tb * 1.4;
        const vx = (b.a - 0.5) * 900 * fs, vy = (-380 - b.b * 520) * fs, vz = (b.c - 0.35) * 900 * fs;
        const z = vz * T, sc = fov / Math.max(80, fov - z);
        items.push({ z: z, kind: 'b', x: ox + vx * T * sc, y: oy + (vy * T + 490 * fs * T * T) * sc, s: sc * (0.9 + b.d * 0.6) * Math.max(0.7, fs), rot: b.d * 6 + T * (b.a - 0.5) * 12, a: fade });
      });
    }
    const tp = (p - 0.86) / 0.14;
    if (tp > 0) {
      const ang = P.rz * Math.PI / 180, h = 560 * P.s * 0.5 * 0.92;
      const mx = cx + Math.sin(ang) * h, my = cy - Math.cos(ang) * h;
      const floor = this.narrow ? H - 280 : H - 150 * fs;
      this.beans.forEach((b, i) => {
        const st = (i / this.beans.length) * 0.75, T = (tp - st) * 2.2;
        if (T <= 0) return;
        const fall = Math.max(1, floor - my), tl = Math.sqrt(2 * fall / 1400);
        const spread = (b.a - 0.5) * 50;
        let x, y, rot;
        if (T < tl) { x = mx + spread * T / tl - 60 * T; y = my + 0.5 * 1400 * T * T; rot = T * 10 * (b.b - 0.5); }
        else { const px = (b.a - 0.5) * 2, hgt = Math.max(0, 1 - px * px) * 80 * b.c * fs; x = mx - 60 * tl + px * 180 * fs; y = floor - hgt; rot = b.d * 6; }
        items.push({ z: (b.c - 0.5) * 40, kind: 'b', x: x, y: y, s: (1.1 + b.d * 0.4) * Math.max(0.7, fs), rot: rot, a: 1 });
      });
    }
    const now = this.t;
    this.taps = this.taps.filter((q) => now - q.t < 1.6);
    this.taps.forEach((q) => {
      const T = now - q.t;
      for (let k = 0; k < 26; k++) {
        const b = this.beans[(k * 5 + q.seed) % this.beans.length];
        const vx = (b.a - 0.5) * 700, vy = -300 - b.b * 420, vz = (b.c - 0.3) * 700;
        const z = vz * T, sc = fov / Math.max(80, fov - z);
        items.push({ z: z, kind: 'b', x: q.x + vx * T * sc, y: q.y + (vy * T + 490 * T * T) * sc, s: sc, rot: T * 8 * (b.a - 0.5) + b.d * 6, a: 1 - this.sm(1.1, 1.6, T) });
      }
    });
    items.sort((a, b) => a.z - b.z);
    items.forEach((it) => {
      const g = it.z < 0 ? B.g : F.g;
      if (it.kind === 'c') this.cherry(g, it.x, it.y, it.s, it.rot, it.tone);
      else if (it.kind === 'l') this.leaf(g, it.x, it.y, it.s, it.rot);
      else this.bean(g, it.x, it.y, it.s, it.rot, it.a);
    });
  }
  cursorLabel(txt) {
    if (!this.cursor) return;
    const big = !!txt;
    this.cursor.style.width = big ? '74px' : '18px'; this.cursor.style.height = big ? '74px' : '18px'; this.cursor.style.margin = big ? '-37px 0 0 -37px' : '-9px 0 0 -9px';
    if (this.cLabel) this.cLabel.textContent = txt;
  }
  flyToCart(e) {
    if (!this.cartBtn || this.reduce || !e || !e.currentTarget) return;
    const card = e.currentTarget.closest('.size-card'); if (!card) return;
    const img = card.querySelector('img.bagimg'), a = img.getBoundingClientRect(), b = this.cartBtn.getBoundingClientRect();
    const fly = img.cloneNode(true);
    Object.assign(fly.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', height: a.height + 'px', zIndex: 90, pointerEvents: 'none', transition: 'none', transform: 'none', margin: 0 });
    document.body.appendChild(fly);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const an = fly.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: 'translate(' + dx * 0.4 + 'px,' + (dy * 0.4 - 160) + 'px) scale(.6) rotate(-20deg)', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.08) rotate(-40deg)', opacity: 0.2 }
    ], { duration: 900, easing: 'cubic-bezier(.5,0,.3,1)' });
    an.onfinish = () => fly.remove();
  }
  renderVals() {
    const S = this.state;
    const chapters = [
      { n: '01', tag: 'Boneza, Rutsiro', accent: '#1A1A1A', body: 'Single-origin coffee from the hills of Boneza, above Lake Kivu. Grown, washed and roasted by one family.' },
      { n: '02', tag: 'Altitude', accent: '#1A1A1A', body: 'Grown at 1,500 to 1,900 metres above Lake Kivu, about 165 km from Kigali.' },
      { n: '03', tag: 'The cherry', accent: '#1A1A1A', body: '100% Red Bourbon. Only the ripe red cherries are picked, by hand: 90% of our farmers and workers are women.' },
      { n: '04', tag: 'Washed & roasted', accent: '#AA7F54', body: 'Fully washed at our own station, then roasted by three generations of the Kubwimana family.' },
      { n: '05', tag: 'Kigali', accent: '#1A1A1A', body: 'Delivered anywhere in Kigali within 24 hours. Or pick it up free at KN 51 St, No. 11.' }
    ];
    const data = [
      { size: '250 g', price: 'RWF 6,000', note: 'a first taste', h: 300, ghost: '6K' },
      { size: '500 g', price: 'RWF 12,000', note: 'the home bag', h: 390, ghost: '12K' },
      { size: '1 kg', price: 'RWF 24,000', note: 'office & café', h: 480, ghost: '24K' }
    ];
    const sizes = data.map((d, i) => {
      const hov = S.hover === i, added = S.added === i;
      return Object.assign({}, d, {
        h: S.narrow ? Math.round(d.h * 0.62) : d.h,
        ghostOp: hov ? 1 : 0, ghostSc: hov ? 1 : 0.85,
        lift: hov ? 'translateY(-34px) rotate(-3deg) scale(1.04)' : 'translateY(0) rotate(0deg)',
        btn: added ? 'Added ✓' : 'Add', btnBg: added ? '#FBF8F3' : '#AA7F54',
        enter: () => { this.setState({ hover: i }); this.cursorLabel('ADD'); },
        leave: () => { this.setState({ hover: -1 }); this.cursorLabel(''); },
        add: (e) => { this.flyToCart(e); this.setState({ cart: this.state.cart + 1, added: i }); clearTimeout(this.addT); this.addT = setTimeout(() => this.setState({ added: -1 }), 1400); }
      });
    });
    const photos = [
      { src: '/images/women-drying-beds.jpg', alt: 'Women at the coffee drying beds, Lake Kivu behind them', n: '90%', cap: 'of our farmers and workers are women.' },
      { src: '/images/hand-cherries.jpg', alt: 'A hand holding freshly picked red coffee cherries', n: 'Hand-picked', cap: 'Only ripe red cherries make it into the bag.' },
      { src: '/images/lake-kivu.jpg', alt: 'Lake Kivu seen from the hills of Boneza', n: '1,500–1,900 m', cap: 'Red Bourbon on the hills of Rutsiro, above Lake Kivu.' },
      { src: '/images/washing-station.jpg', alt: 'Drying beds above Lake Kivu', n: 'Lake Kivu', cap: 'Dried on raised beds in the lake air.' },
      { src: '/images/bag-cherries-beans.jpg', alt: 'The Boneza bag beside ripe cherries, beans and a cup', n: 'Three generations', cap: 'The Kubwimana family, from cherry to cup.' },
      { src: '/images/bag-latte.jpg', alt: 'A Boneza bag beside a latte on a wooden table', n: 'Your table', cap: 'Roasted, packed and sent to you in Kigali.' }
    ].map((ph, i, all) => Object.assign({}, ph, { a: Math.round(i * 360 / all.length) }));
    const PH = !!this.props.phone, LK = (d, p) => (PH ? p : d);
    return {
      // Phone menu: the page links open as a drop-down under the header.
      menuOpen: !!this.state.menu,
      menuClass: 'hdr-nav' + (this.state.menu ? ' open' : ''),
      toggleMenu: () => this.setState({ menu: !this.state.menu }),
      closeMenu: (e) => { if (e.target.closest('a')) this.setState({ menu: false }); },
      navShop: LK('/shop', '/shop'), navStory: LK('/story', '/story'), navWholesale: LK('/wholesale', '/wholesale'), navContact: LK('/contact', '/contact'), navCart: LK('/bag', '/bag'),
      cart: S.cart, heroH: S.demo ? 900 : 5200, chapters: chapters, sizes: sizes, photos: photos,
      setSplash: (el) => { this.splashC = el; },
      setCursor: (el) => { this.cursor = el; }, setCursorLabel: (el) => { this.cLabel = el; },
      setCartBtn: (el) => { this.cartBtn = el; }, setHero: (el) => { this.hero = el; }, setStage: (el) => { this.stage = el; },
      setBg: (el) => { this.bg = el; }, setWords: (el) => { this.words = el; }, setBack: (el) => { this.backC = el; }, setFront: (el) => { this.frontC = el; },
      setBag: (el) => { this.bag = el; }, setGL: (el) => { this.glC = el; }, setBagTop: (el) => { this.bagTop = el; }, setBagBack: (el) => { this.bagBack = el; }, setShadow: (el) => { this.shadow = el; }, setSheen: (el) => { this.sheen = el; },
      setFrontWord: (el) => { this.frontWord = el; }, setCopy: (el) => { this.copy = el; }, setRail: (el) => { this.rail = el; }, setAlt: (el) => { this.alt = el; },
      setHeroCta: (el) => { this.heroCta = el; }, setRow1: (el) => { this.row1 = el; }, setRow2: (el) => { this.row2 = el; }, setRing: (el) => { this.ringEl = el; },
      setDoor: (el) => { this.door = el; }, setDropBag: (el) => { this.dropBag = el; },
      onRootMove: (e) => {
        this.mx = e.clientX / window.innerWidth - 0.5;
        this.my = Math.max(-0.5, Math.min(0.5, e.clientY / Math.min(window.innerHeight, 1000) - 0.5));
        if (this.cursor) this.cursor.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      },
      bagDown: (e) => { this.drag = { kind: 'bag', x: e.clientX, x0: e.clientX }; },
      bagTap: (e) => {
        if (this.drag && Math.abs(e.clientX - this.drag.x0) > 6) return;
        if (!this.stage) return;
        const r = this.stage.getBoundingClientRect();
        this.taps.push({ t: this.t, x: e.clientX - r.left, y: e.clientY - r.top, seed: Math.floor(Math.random() * 40) });
        this.spinV += 18;
      },
      bagEnter: () => this.cursorLabel('SPIN'), bagLeave: () => this.cursorLabel(''),
      ringEnter: () => this.cursorLabel('DRAG'),
      ringDown: (e) => { this.drag = { kind: 'ring', x: e.clientX }; }
    };
  }
}

const DEFAULTS = {};

export default function TheBag(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
