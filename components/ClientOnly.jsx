'use client';
// The converted pages read the browser (screen size, saved bag) as they start,
// so they render in the browser only. See README: server rendering is a follow-up.
import { useSyncExternalStore } from 'react';

const noop = () => () => {};

export default function ClientOnly({ children }) {
  const ready = useSyncExternalStore(noop, () => true, () => false);
  return ready ? children : <div style={{ minHeight: '100vh', background: '#FBF8F3' }} />;
}
