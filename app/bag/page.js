import ClientOnly from '@/components/ClientOnly';
import Cart from '@/components/Cart';

export const metadata = { title: 'Your bag' };

export default function Page() {
  return (
    <ClientOnly>
      <Cart />
    </ClientOnly>
  );
}
