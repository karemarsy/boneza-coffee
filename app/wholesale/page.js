import ClientOnly from '@/components/ClientOnly';
import Wholesale from '@/components/Wholesale';

export const metadata = { title: 'Wholesale' };

export default function Page() {
  return (
    <ClientOnly>
      <Wholesale />
    </ClientOnly>
  );
}
