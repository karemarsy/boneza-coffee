import ClientOnly from '@/components/ClientOnly';
import Shop from '@/components/Shop';

export const metadata = { title: 'Shop' };

export default function Page() {
  return (
    <ClientOnly>
      <Shop />
    </ClientOnly>
  );
}
