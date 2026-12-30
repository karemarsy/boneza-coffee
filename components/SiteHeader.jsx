'use client';
// Converted from the Boneza design canvas (SiteHeader.dc.html). Page logic is kept as designed.
import React, { Fragment } from 'react';
import { createPortal } from 'react-dom';
import { DCLogic, usePhone } from '@/lib/dc';


const CSS = `body{margin:0}
@media (max-width:700px){.bp header.sh .sh-nav{gap:12px!important;justify-content:space-between}}
@media (max-width:380px){.bp header.sh .sh-nav{gap:8px!important;font-size:12.5px!important}}`;

class Component extends DCLogic {
  componentDidMount() {
    // Pages that don't hold the bag themselves show what is saved in it.
    try {
      const b = JSON.parse(window.localStorage.getItem('boneza-bag') || 'null');
      this.setState({ saved: b && b.qty > 0 ? b.qty : 0 });
    } catch (e) {
      this.setState({ saved: 0 });
    }
    // Keep the menu on screen while the page scrolls. The header is fixed
    // over the spot it was designed in; a placeholder of the same height
    // keeps the page layout where it was.
    this.place = () => {
      const s = this.spacer, h = this.hdr;
      if (!s || !h) return;
      const r = s.getBoundingClientRect();
      const fx = { left: Math.round(r.left), width: Math.round(r.width), top: Math.min(Math.round(r.top + window.scrollY), 20) };
      const ph = h.offsetHeight;
      const o = this.state.fx;
      if (ph !== this.state.ph || !o || o.left !== fx.left || o.width !== fx.width || o.top !== fx.top) this.setState({ fx, ph });
    };
    this.place();
    window.addEventListener('resize', this.place);
    if (window.ResizeObserver) { this.ro = new ResizeObserver(this.place); this.ro.observe(this.hdr); this.ro.observe(this.spacer); }
  }
  componentWillUnmount() {
    window.removeEventListener('resize', this.place);
    if (this.ro) this.ro.disconnect();
  }
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <div ref={v.setSpacer} style={{ height: v.spacerH }}>
      {v.lift(
      <header ref={v.setHdr} className="sh" style={{ ...v.fixed, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 16px", padding: "10px 10px 10px 16px", borderRadius: "999px", background: "#1A1A1A", color: "#FBF8F3", fontFamily: "Manrope, system-ui, sans-serif", boxShadow: "0 18px 40px -24px rgba(26,26,26,0.6)" }}>
        {" "}
        <a href={v.homeHref} className="sh-logo" aria-label="Boneza Coffee, home" style={{ display: "block", height: "60px", margin: "-12px 0", lineHeight: "0" }}>
          <img src="/images/logo-light.png" alt="Boneza Coffee, flavours of our origin" style={{ height: "100%", width: "auto", display: "block" }} />
        </a>
        {" "}
        <nav aria-label="Main" className="sh-nav" style={{ display: "flex", gap: "30px", fontSize: "14px", fontWeight: "500" }}>
          {" "}
          {(v.links || []).map((l, l$i) => (
            <Fragment key={l$i}>
              <a href={l.href} style={{ textDecoration: "none", whiteSpace: "nowrap", padding: "12px 0", color: l.color, borderBottom: `2px solid ${l.line}` }}>
                {l.label}
              </a>
            </Fragment>
          ))}
          {" "}
        </nav>
        {" "}
        <a href={v.cartHref} className="pill" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 10px 0 22px", borderRadius: "999px", background: "#AA7F54", color: "#1A1A1A", font: "600 15px 'DM Sans', sans-serif", textDecoration: "none" }}>
          {"Bag "}
          <span style={{ display: "inline-flex", minWidth: "28px", height: "28px", borderRadius: "14px", alignItems: "center", justifyContent: "center", background: "#1A1A1A", color: "#FBF8F3", fontSize: "13px" }}>
            {v.count}
          </span>
        </a>
        {" "}
      </header>
      )}
      </div>
      </>
    );
  }

  renderVals() {
    const P = !!this.props.phone, a = this.props.active ?? 'shop';
    const L = (d, p) => (P ? p : d);
    const items = [
      ['home', 'Home', L('/', '/')],
      ['shop', 'Shop', L('/shop', '/shop')],
      ['story', 'Our story', L('/story', '/story')],
      ['wholesale', 'Wholesale', L('/wholesale', '/wholesale')],
      ['contact', 'Contact', L('/contact', '/contact')]
    ];
    const fx = this.state.fx;
    return {
      setSpacer: (el) => { this.spacer = el; },
      setHdr: (el) => { if (el && this.ro && el !== this.hdr) this.ro.observe(el); this.hdr = el; },
      // Once placed, the header is drawn outside the page sections so none of them can cover it.
      // It goes into the page's outer wrapper (.bp), which keeps the page's phone styles for the menu.
      lift: (el) => (fx && this.spacer ? createPortal(el, this.spacer.closest('.bp') || document.body) : el),
      spacerH: fx ? this.state.ph + 'px' : 'auto',
      fixed: fx ? { position: 'fixed', zIndex: 60, top: fx.top + 'px', left: fx.left + 'px', width: fx.width + 'px', boxSizing: 'border-box' } : {},
      homeHref: items[0][2],
      cartHref: L('/bag', '/bag'),
      count: this.props.count ?? this.state.saved ?? 0,
      links: items.map(([k, label, href]) => ({ label, href, color: k === a ? '#FBF8F3' : '#CFC9C0', line: k === a ? '#AA7F54' : 'transparent' }))
    };
  }
}

const DEFAULTS = {"active":"shop"};

export default function SiteHeader(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
