'use client';
// Converted from the Boneza design canvas (Wholesale.dc.html). Page logic is kept as designed.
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
@media (max-width:700px){.bp .dk-h{font-size:44px!important}.bp .dk-head{top:28px!important}.bp .dk-card{flex-direction:column!important;align-items:flex-start!important;justify-content:flex-end!important;gap:18px!important;padding:28px!important}.bp .dk-big{font-size:84px!important}.bp .dk-ic{width:84px!important;height:84px!important}.bp .dk-t{font-size:36px!important}.bp .dk-p{font-size:16px!important}.bp .hero-h{font-size:64px!important}.bp .hero{min-height:560px!important}.bp .big-num{font-size:150px!important}.bp .pad-m{padding:28px!important}.bp .grid2{grid-template-columns:1fr!important}.bp .one-m{grid-template-columns:1fr!important}.bp .thumb-m{height:150px!important}}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div className="bp" style={{ background: "#FBF8F3", color: "#1A1A1A", fontFamily: "Manrope, system-ui, sans-serif" }}>
        {" "}
        <section ref={v.setHero} aria-labelledby="w-title" style={{ background: "#1A1A1A", color: "#FBF8F3", overflow: "hidden" }}>
          {" "}
          <div className="wrap" style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 40px 0" }}>
            {" "}
            <SiteHeader active={"wholesale"} phone={v.phone} />
            {" "}
          </div>
          {" "}
          <div className="wrap stack-m sec" style={{ maxWidth: "1280px", margin: "0 auto", padding: "90px 40px 110px", display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)", gap: "40px", alignItems: "center" }}>
            {" "}
            <div>
              {" "}
              <p className="mono rise" style={{ margin: "0 0 18px", color: "#AA7F54" }}>
                {"Wholesale · bulk from 10 kg"}
              </p>
              {" "}
              <h1 id="w-title" className="disp hero-h rise" style={{ margin: "0", fontSize: "112px", animationDelay: ".1s" }}>
                {"Coffee for cafés, hotels, roasters & importers"}
              </h1>
              {" "}
              <p style={{ margin: "26px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#CFC9C0", maxWidth: "540px" }}>
                {"Bulk prices from 10 kg, regular delivery and help setting up. Single-origin Red Bourbon, straight from our family's washing station in Boneza."}
              </p>
              {" "}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "34px" }}>
                {" "}
                <a href="#quote" className="pill" style={{ background: "#AA7F54", color: "#1A1A1A" }}>
                  {"Request a quotation →"}
                </a>
                {" "}
                <a href="https://wa.me/250788305492" className="pill" style={{ background: "#262321", color: "#FBF8F3" }}>
                  {"Message us on WhatsApp"}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div ref={v.setStage} onPointerMove={v.tilt} onPointerLeave={v.untilt} style={{ position: "relative", height: "560px", perspective: "1200px" }}>
              {" "}
              <div ref={v.setOrb} aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "460px", height: "460px", margin: "-230px 0 0 -230px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #C49B70, #AA7F54 55%, #8A6A48)" }}></div>
              {" "}
              <p ref={v.setWord} aria-hidden="true" className="disp" style={{ position: "absolute", left: "0", right: "0", top: "50%", transform: "translateY(-50%)", margin: "0", textAlign: "center", fontSize: "150px", color: "rgba(251,248,243,.07)" }}>
                {"10 kg+"}
              </p>
              {" "}
              <div style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {" "}
                <div ref={v.setDrift} style={{ willChange: "transform" }}>
                  <div className="bag-bob">
                    <div ref={v.setTiltEl} style={{ transition: "transform .5s cubic-bezier(.2,.8,.2,1)" }}>
                      {" "}
                      <img className="bag-img" src="/images/bag.png" alt="The Boneza Coffee bag" style={{ display: "block", height: "470px", width: "auto", filter: "drop-shadow(0 40px 40px rgba(0,0,0,.5))" }} />
                      {" "}
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <main>
          {" "}
          <section ref={v.setDeck} aria-labelledby="o-title" style={{ position: "relative", height: "3600px" }}>
            {" "}
            <div ref={v.setDStage} style={{ position: "sticky", top: "0", height: "800px", overflow: "hidden" }}>
              {" "}
              <div className="dk-head" style={{ position: "absolute", left: "max(40px, calc(50% - 600px))", right: "max(40px, calc(50% - 600px))", top: "56px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                {" "}
                <h2 id="o-title" className="disp dk-h" style={{ margin: "0", fontSize: "80px", lineHeight: "1" }}>
                  {"What we offer"}
                </h2>
                {" "}
                <p ref={v.setDCount} className="mono" aria-hidden="true" style={{ margin: "0", color: "#8A6A48" }}>
                  {"01 / 04"}
                </p>
                {" "}
              </div>
              {" "}
              <ul ref={v.setCards} style={{ listStyle: "none", margin: "0", padding: "0", position: "absolute", left: "max(40px, calc(50% - 600px))", right: "max(40px, calc(50% - 600px))", top: "190px", bottom: "56px" }}>
                <li className="dk-card" style={{ position: "absolute", inset: "0", borderRadius: "36px", background: "#F0E8DC", color: "#1A1A1A", padding: "56px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "48px", boxShadow: "0 -24px 60px -30px rgba(26,26,26,.45)", willChange: "transform", transformOrigin: "50% 0" }}>
                  {" "}
                  <div>
                    <p className="disp dk-big" style={{ margin: "0", fontSize: "200px", lineHeight: ".85", color: "#AA7F54", whiteSpace: "nowrap" }}>
                      {"10 kg"}
                    </p>
                  </div>
                  {" "}
                  <div style={{ maxWidth: "560px" }}>
                    {" "}
                    <p className="mono" style={{ margin: "0 0 16px", color: "#AA7F54" }}>
                      {"01 / 04"}
                    </p>
                    {" "}
                    <h3 className="disp dk-t" style={{ margin: "0", fontSize: "72px", lineHeight: "1", fontWeight: "400" }}>
                      {"Bulk prices"}
                    </h3>
                    {" "}
                    <p className="dk-p" style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.55", color: "#4A4038" }}>
                      {"Better prices on orders from 10 kg."}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                <li className="dk-card" style={{ position: "absolute", inset: "0", borderRadius: "36px", background: "#AA7F54", color: "#1A1A1A", padding: "56px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "48px", boxShadow: "0 -24px 60px -30px rgba(26,26,26,.45)", willChange: "transform", transformOrigin: "50% 0" }}>
                  {" "}
                  <div>
                    <svg className="dk-ic" aria-hidden="true" width="190" height="190" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 7h11v9H3z"></path>
                      <path d="M14 10h4l3 3v3h-7z"></path>
                      <circle cx="7" cy="18" r="1.8"></circle>
                      <circle cx="17" cy="18" r="1.8"></circle>
                    </svg>
                  </div>
                  {" "}
                  <div style={{ maxWidth: "560px" }}>
                    {" "}
                    <p className="mono" style={{ margin: "0 0 16px", color: "#1A1A1A" }}>
                      {"02 / 04"}
                    </p>
                    {" "}
                    <h3 className="disp dk-t" style={{ margin: "0", fontSize: "72px", lineHeight: "1", fontWeight: "400" }}>
                      {"Regular delivery"}
                    </h3>
                    {" "}
                    <p className="dk-p" style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.55", color: "#2A211A" }}>
                      {"Fresh coffee on a schedule that fits your business."}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                <li className="dk-card" style={{ position: "absolute", inset: "0", borderRadius: "36px", background: "#E7CFA9", color: "#1A1A1A", padding: "56px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "48px", boxShadow: "0 -24px 60px -30px rgba(26,26,26,.45)", willChange: "transform", transformOrigin: "50% 0" }}>
                  {" "}
                  <div>
                    <svg className="dk-ic" aria-hidden="true" width="190" height="190" viewBox="0 0 24 24" fill="none" stroke="#8A6A48" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 11h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"></path>
                      <path d="M17 12h1.5a2.5 2.5 0 0 1 0 5H17"></path>
                      <path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4"></path>
                    </svg>
                  </div>
                  {" "}
                  <div style={{ maxWidth: "560px" }}>
                    {" "}
                    <p className="mono" style={{ margin: "0 0 16px", color: "#8A6A48" }}>
                      {"03 / 04"}
                    </p>
                    {" "}
                    <h3 className="disp dk-t" style={{ margin: "0", fontSize: "72px", lineHeight: "1", fontWeight: "400" }}>
                      {"Help setting up"}
                    </h3>
                    {" "}
                    <p className="dk-p" style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.55", color: "#4A4038" }}>
                      {"We help you get your coffee service started."}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                <li className="dk-card" style={{ position: "absolute", inset: "0", borderRadius: "36px", background: "#262321", color: "#FBF8F3", padding: "56px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "48px", boxShadow: "0 -24px 60px -30px rgba(26,26,26,.45)", willChange: "transform", transformOrigin: "50% 0" }}>
                  {" "}
                  <div>
                    <svg className="dk-ic" aria-hidden="true" width="190" height="190" viewBox="0 0 24 24" fill="none" stroke="#AA7F54" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path>
                    </svg>
                  </div>
                  {" "}
                  <div style={{ maxWidth: "560px" }}>
                    {" "}
                    <p className="mono" style={{ margin: "0 0 16px", color: "#AA7F54" }}>
                      {"04 / 04"}
                    </p>
                    {" "}
                    <h3 className="disp dk-t" style={{ margin: "0", fontSize: "72px", lineHeight: "1", fontWeight: "400" }}>
                      {"Export"}
                    </h3>
                    {" "}
                    <p className="dk-p" style={{ margin: "18px 0 0", fontSize: "20px", lineHeight: "1.55", color: "#CFC9C0" }}>
                      {"Importers and roasters abroad: ask us about export."}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
              </ul>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sec" aria-labelledby="sp-title" style={{ background: "#F0E8DC", padding: "110px 0" }}>
            {" "}
            <div className="wrap stack-m" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "56px", alignItems: "start" }}>
              {" "}
              <div>
                {" "}
                <p className="mono" style={{ margin: "0 0 14px", color: "#8A6A48" }}>
                  {"The coffee"}
                </p>
                {" "}
                <h2 id="sp-title" className="disp h-l rv" style={{ margin: "0", fontSize: "72px" }}>
                  {"One origin, one family"}
                </h2>
                {" "}
                <dl style={{ margin: "34px 0 0", display: "grid", gridTemplateColumns: "150px 1fr", rowGap: "14px", fontSize: "16px" }}>
                  <dt className="rv" style={{ color: "#6B5F55" }}>
                    {"Origin"}
                  </dt>
                  <dd className="rv" style={{ margin: "0", fontWeight: "600" }}>
                    {"Boneza, Rutsiro, Rwanda"}
                  </dd>
                  <dt className="rv" style={{ color: "#6B5F55" }}>
                    {"Altitude"}
                  </dt>
                  <dd className="rv" style={{ margin: "0", fontWeight: "600" }}>
                    {"1,500–1,900 m"}
                  </dd>
                  <dt className="rv" style={{ color: "#6B5F55" }}>
                    {"Variety"}
                  </dt>
                  <dd className="rv" style={{ margin: "0", fontWeight: "600" }}>
                    {"100% Red Bourbon Arabica"}
                  </dd>
                  <dt className="rv" style={{ color: "#6B5F55" }}>
                    {"Process"}
                  </dt>
                  <dd className="rv" style={{ margin: "0", fontWeight: "600" }}>
                    {"Fully washed, at our own station"}
                  </dd>
                  <dt className="rv" style={{ color: "#6B5F55" }}>
                    {"Roasted by"}
                  </dt>
                  <dd className="rv" style={{ margin: "0", fontWeight: "600" }}>
                    {"The Kubwimana family"}
                  </dd>
                </dl>
                {" "}
              </div>
              {" "}
              <div style={{ padding: "40px", borderRadius: "32px", background: "#FBF8F3" }} className="pad-m rv">
                {" "}
                <p className="mono" style={{ margin: "0", color: "#8A6A48" }}>
                  {"Price list"}
                </p>
                {" "}
                <p className="disp" style={{ margin: "14px 0 0", fontSize: "34px", lineHeight: "1.15" }}>
                  {"Bulk prices from 10 kg"}
                </p>
                {" "}
                <p style={{ margin: "18px 0 0", padding: "14px 16px", borderRadius: "14px", background: "#F0E8DC", fontSize: "14px", color: "#5A4A3A" }}>
                  {"[WHOLESALE PRICE LIST: TO CONFIRM WITH BONEZA]"}
                </p>
                {" "}
                <p style={{ margin: "18px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#4A4038" }}>
                  {"For retail, a bag is RWF 6,000 (250 g), RWF 12,000 (500 g) or RWF 24,000 (1 kg)."}
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="quote" className="wrap sec" aria-labelledby="q-title" style={{ maxWidth: "1280px", margin: "0 auto", padding: "120px 40px" }}>
            {" "}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0, .9fr) minmax(0, 1.1fr)", gap: "56px", alignItems: "start" }}>
              {" "}
              <div>
                {" "}
                <p className="mono" style={{ margin: "0 0 14px", color: "#8A6A48" }}>
                  {"Request a quotation"}
                </p>
                {" "}
                <h2 id="q-title" className="disp h-l rv" style={{ margin: "0", fontSize: "80px" }}>
                  {"Tell us what you need"}
                </h2>
                {" "}
                <p style={{ margin: "22px 0 0", fontSize: "17px", lineHeight: "1.65", color: "#4A4038" }}>
                  {"Orders, wholesale, export: you can also call or message us on WhatsApp."}
                </p>
                {" "}
                <p style={{ margin: "22px 0 0", fontSize: "17px", lineHeight: "1.9" }}>
                  <a href="tel:+250788305492" style={{ fontWeight: "700" }}>
                    {"+250 788 305 492"}
                  </a>
                  <br />
                  <a href="tel:+250786399657" style={{ fontWeight: "700" }}>
                    {"+250 786 399 657"}
                  </a>
                  <br />
                  <a href="mailto:info@bonezacoffee.com">
                    {"info@bonezacoffee.com"}
                  </a>
                </p>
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
                        {"Your request for a quotation is with us. We'll get back to you by email or WhatsApp."}
                      </p>
                      {" "}
                      <button type="button" onClick={v.reset} className="pill" style={{ alignSelf: "flex-start", marginTop: "28px", background: "#1A1A1A", color: "#FBF8F3" }}>
                        {"Send another request"}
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
                      <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                        {" "}
                        <label>
                          <span className="lbl">
                            {"Business name"}
                          </span>
                          <input className="field" name="business" autoComplete="organization" />
                        </label>
                        {" "}
                        <label>
                          <span className="lbl">
                            {"Type of business"}
                          </span>
                          <select className="field" name="type">
                            <option>
                              {"Café"}
                            </option>
                            <option>
                              {"Hotel"}
                            </option>
                            <option>
                              {"Restaurant"}
                            </option>
                            <option>
                              {"Office"}
                            </option>
                            <option>
                              {"Roaster"}
                            </option>
                            <option>
                              {"Importer"}
                            </option>
                            <option>
                              {"Other"}
                            </option>
                          </select>
                        </label>
                        {" "}
                      </div>
                      {" "}
                      <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                        {" "}
                        <label>
                          <span className="lbl">
                            {"Your name"}
                          </span>
                          <input className="field" name="name" autoComplete="name" />
                        </label>
                        {" "}
                        <label>
                          <span className="lbl">
                            {"Email *"}
                          </span>
                          <input className="field" name="email" type="email" required={true} autoComplete="email" />
                        </label>
                        {" "}
                      </div>
                      {" "}
                      <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                        {" "}
                        <label>
                          <span className="lbl">
                            {"Phone or WhatsApp"}
                          </span>
                          <input className="field" name="phone" type="tel" autoComplete="tel" placeholder="+250" />
                        </label>
                        {" "}
                        <label>
                          <span className="lbl">
                            {"Volume a month"}
                          </span>
                          <select className="field" name="volume">
                            <option>
                              {"10–25 kg"}
                            </option>
                            <option>
                              {"25–50 kg"}
                            </option>
                            <option>
                              {"50–100 kg"}
                            </option>
                            <option>
                              {"More than 100 kg"}
                            </option>
                            <option>
                              {"Not sure yet"}
                            </option>
                          </select>
                        </label>
                        {" "}
                      </div>
                      {" "}
                      <label>
                        <span className="lbl">
                          {"Message *"}
                        </span>
                        <textarea className="field" name="message" required={true} placeholder="Tell us about your business and your coffee setup..."></textarea>
                      </label>
                      {" "}
                      <button type="submit" className="pill" style={{ justifySelf: "start", background: "#1A1A1A", color: "#FBF8F3" }}>
                        {"Request quotation →"}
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
    this.ds = 0; this.hs = 0; this.last = 0;
    const loop = (t) => { const dt = this.last ? Math.min(64, t - this.last) : 16; this.last = t; this.frame(dt); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  frame(dt) {
    const cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
    const ease = this.reduce ? 1 : 1 - Math.exp(-dt / 120), ih = window.innerHeight || 900;
    if (this.hero && this.drift) {
      const r = this.hero.getBoundingClientRect();
      this.hs += (cl(-r.top / Math.max(1, r.height)) - this.hs) * ease; const p = this.hs;
      this.drift.style.transform = 'translateY(' + (110 * p).toFixed(1) + 'px) rotate(' + (9 * p).toFixed(2) + 'deg) scale(' + (1 - 0.1 * p).toFixed(4) + ')';
      if (this.orb) this.orb.style.transform = 'scale(' + (1 + 0.55 * p).toFixed(4) + ')';
      if (this.word) this.word.style.transform = 'translateY(-50%) scale(' + (1 + 0.7 * p).toFixed(4) + ')';
    }
    const sec = this.deck, st = this.dstage, box = this.cards;
    if (sec && st && box) {
      const sh = ih > 1500 ? 900 : Math.max(560, Math.min(1000, ih));
      if (st.style.height !== sh + 'px') { st.style.height = sh + 'px'; sec.style.height = Math.round(sh * 4.6) + 'px'; }
      const narrow = (st.clientWidth || 1440) <= 700;
      if (this.narrow !== narrow) { this.narrow = narrow; box.style.top = (narrow ? 130 : 190) + 'px'; box.style.bottom = (narrow ? 28 : 56) + 'px'; }
      const r = sec.getBoundingClientRect();
      this.ds += (cl(-r.top / Math.max(1, r.height - sh)) - this.ds) * ease;
      const cs = box.children, n = cs.length, x = this.ds * (n - 1), i = Math.min(n - 2, Math.floor(x)), u = x - i;
      const pos = i + sm((u - 0.2) / 0.6), bh = box.clientHeight || 500;
      for (let j = 0; j < n; j++) {
        const arr = j === 0 ? 1 : sm(pos - (j - 1));
        const over = Math.max(0, Math.min(n - 1, pos) - j);
        const el = cs[j];
        el.style.transform = 'translate3d(0,' + ((1 - arr) * (bh + 90) - 14 * over).toFixed(1) + 'px,0) scale(' + (1 - 0.045 * over).toFixed(4) + ')';
        el.style.filter = over > 0.01 ? 'brightness(' + (1 - 0.18 * Math.min(1, over)).toFixed(3) + ')' : 'none';
        el.style.visibility = arr <= 0.001 || over > 2.5 ? 'hidden' : 'visible';
      }
      if (this.dcount) { const t = '0' + (Math.round(pos) + 1) + ' / 0' + n; if (this.dcount.textContent !== t) this.dcount.textContent = t; }
    }
    if (!this.rvs && this.deck) { const root = this.deck.closest('.bp'); this.rvs = root ? Array.prototype.slice.call(root.querySelectorAll('.rv')) : []; }
    if (this.rvs) for (let j = 0; j < this.rvs.length; j++) {
      const el = this.rvs[j], r = el.getBoundingClientRect(), a = this.reduce ? 1 : sm((ih * 0.96 - r.top) / (ih * 0.3));
      el.style.opacity = (0.08 + 0.92 * a).toFixed(3);
      el.style.transform = 'translateY(' + ((1 - a) * 60).toFixed(1) + 'px)';
    }
  }
  renderVals() {
    const P = !!this.props.phone;
    return {
      phone: P,
      sent: this.state.sent,
      notSent: !this.state.sent,
      sentName: this.state.name ? ', ' + this.state.name : '',
      send: (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        this.setState({ sent: true, name: String(f.get('name') || '').trim().split(' ')[0] });
      },
      reset: () => this.setState({ sent: false, name: '' }),
      setStage: (el) => { this.stage = el; },
      setHero: (el) => { this.hero = el; }, setOrb: (el) => { this.orb = el; }, setWord: (el) => { this.word = el; }, setDrift: (el) => { this.drift = el; },
      setDeck: (el) => { this.deck = el; }, setDStage: (el) => { this.dstage = el; }, setCards: (el) => { this.cards = el; }, setDCount: (el) => { this.dcount = el; },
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

export default function Wholesale(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
