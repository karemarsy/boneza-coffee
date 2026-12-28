'use client';
// Small runtime for the pages converted from the Boneza design canvas.
// A page is a class with renderVals() (values for the template) and template(v) (the markup).
import React, { useEffect, useState } from 'react';

export class DCLogic extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return this.template(this.renderVals());
  }
}

const PHONE_QUERY = '(max-width: 700px)';

// True on phone-sized screens. The design switched some behaviour (sizes, links) on a `phone` prop;
// on the real site that comes from the screen width.
export function usePhone() {
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(PHONE_QUERY);
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}
