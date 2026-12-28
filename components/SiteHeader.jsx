'use client';
// Converted from the Boneza design canvas (SiteHeader.dc.html). Page logic is kept as designed.
import React, { Fragment } from 'react';
import { DCLogic, usePhone } from '@/lib/dc';


const CSS = `body{margin:0}`;

class Component extends DCLogic {
  componentDidMount() {
    // Pages that don't hold the bag themselves show what is saved in it.
    try {
      const b = JSON.parse(window.localStorage.getItem('boneza-bag') || 'null');
      this.setState({ saved: b && b.qty > 0 ? b.qty : 0 });
    } catch (e) {
      this.setState({ saved: 0 });
    }
  }
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <header className="sh" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px 16px", padding: "10px 10px 10px 16px", borderRadius: "999px", background: "#1A1A1A", color: "#FBF8F3", fontFamily: "Manrope, system-ui, sans-serif", boxShadow: "0 18px 40px -24px rgba(26,26,26,0.6)" }}>
        {" "}
        <a href={v.homeHref} className="sh-logo" aria-label="Boneza Coffee, home" style={{ display: "block", height: "60px", margin: "-12px 0", lineHeight: "0" }}>
          <img src="/images/logo-light.png" alt="Boneza Coffee, flavours of our origin" style={{ height: "100%", width: "auto", display: "block" }} />
        </a>
        {" "}
        <nav aria-label="Main" className="sh-nav" style={{ display: "flex", gap: "30px", fontSize: "14px", fontWeight: "500" }}>
          {" "}
          {(v.links || []).map((l, l$i) => (
            <Fragment key={l$i}>
              <a href={l.href} style={{ textDecoration: "none", padding: "12px 0", color: l.color, borderBottom: `2px solid ${l.line}` }}>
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
    return {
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
