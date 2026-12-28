import ClientOnly from '@/components/ClientOnly';
import Contact from '@/components/Contact';

export const metadata = { title: 'Contact' };

export default function Page() {
  return (
    <ClientOnly>
      <Contact />
    </ClientOnly>
  );
}
