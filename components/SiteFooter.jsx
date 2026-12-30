'use client';
// Converted from the Boneza design canvas (SiteFooter.dc.html). Page logic is kept as designed.
import React, { Fragment } from 'react';
import { DCLogic, usePhone } from '@/lib/dc';


const CSS = `body{margin:0}
@media (max-width:700px){.sf-cols a{display:inline-flex;align-items:center;min-height:44px}}`;

class Component extends DCLogic {
  template(v) {
    return (
      <>
        <style>{CSS}</style>
      <footer className="sf" style={{ position: "relative", overflow: "hidden", background: "#1A1A1A", color: "#CFC9C0", fontFamily: "Manrope, system-ui, sans-serif", fontSize: "15px", lineHeight: "1.8", padding: "64px 0 0" }}>
        {" "}
        <div className="sf-cols" style={{ position: "relative", zIndex: "2", maxWidth: "1280px", margin: "0 auto", padding: "0 40px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "32px" }}>
          {" "}
          <div>
            {" "}
            <img src="/images/logo-light.png" alt="Boneza Coffee, flavours of our origin" style={{ display: "block", height: "120px", width: "auto", margin: "0 0 14px -6px" }} />
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <p style={{ margin: "0 0 10px", font: "700 11.5px Manrope, sans-serif", letterSpacing: ".16em", textTransform: "uppercase", color: "#AA7F54" }}>
              {"Visit"}
            </p>
            {" "}
            <p style={{ margin: "0" }}>
              {"Shop and pick-up"}
              <br />
              {"KN 51 St, No. 11, Kigali, Rwanda"}
            </p>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <p style={{ margin: "0 0 10px", font: "700 11.5px Manrope, sans-serif", letterSpacing: ".16em", textTransform: "uppercase", color: "#AA7F54" }}>
              {"Talk to us"}
            </p>
            {" "}
            <p style={{ margin: "0" }}>
              <a href="tel:+250788305492" style={{ color: "#FBF8F3", textDecoration: "none" }}>
                {"+250 788 305 492"}
              </a>
              <br />
              <a href="tel:+250786399657" style={{ color: "#FBF8F3", textDecoration: "none" }}>
                {"+250 786 399 657"}
              </a>
              <br />
              <a href="mailto:info@bonezacoffee.com" style={{ color: "#FBF8F3" }}>
                {"info@bonezacoffee.com"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <p style={{ margin: "0 0 10px", font: "700 11.5px Manrope, sans-serif", letterSpacing: ".16em", textTransform: "uppercase", color: "#AA7F54" }}>
              {"Explore"}
            </p>
            {" "}
            <nav aria-label="Footer" style={{ display: "flex", flexDirection: "column" }}>
              {" "}
              {(v.links || []).map((l, l$i) => (
                <Fragment key={l$i}>
                  <a href={l.href} style={{ color: "#FBF8F3", textDecoration: "none" }}>
                    {l.label}
                  </a>
                </Fragment>
              ))}
              {" "}
              <a href="https://www.instagram.com/bonezacoffee/" style={{ color: "#FBF8F3", textDecoration: "none" }}>
                {"Instagram"}
              </a>
              {" "}
              <a href="https://www.linkedin.com/company/boneza-coffee/" style={{ color: "#FBF8F3", textDecoration: "none" }}>
                {"LinkedIn"}
              </a>
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div aria-hidden="true" className="sf-word" style={{ position: "relative", zIndex: "1", marginTop: "40px", textAlign: "center", fontFamily: "'Hedvig Letters Serif', Georgia, serif", fontSize: "300px", lineHeight: ".78", letterSpacing: "-0.04em", color: "#AA7F54", whiteSpace: "nowrap", height: "210px", overflow: "hidden" }}>
          {"Boneza"}
        </div>
        {" "}
      </footer>
      </>
    );
  }

  renderVals() {
    const P = !!this.props.phone;
    const L = (d, p) => (P ? p : d);
    return {
      links: [
        { label: 'Home', href: L('/', '/') },
        { label: 'Shop', href: L('/shop', '/shop') },
        { label: 'Our story', href: L('/story', '/story') },
        { label: 'Wholesale', href: L('/wholesale', '/wholesale') },
        { label: 'Contact', href: L('/contact', '/contact') },
        { label: 'Your bag', href: L('/bag', '/bag') }
      ]
    };
  }
}

const DEFAULTS = {};

export default function SiteFooter(props) {
  const phone = usePhone();
  return <Component {...DEFAULTS} {...props} phone={props.phone ?? phone} />;
}
