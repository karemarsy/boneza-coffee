import ClientOnly from '@/components/ClientOnly';
import TheBag from '@/components/TheBag';

export const metadata = { title: { absolute: 'Boneza Coffee — Red Bourbon from Lake Kivu' } };

export default function Page() {
  return (
    <ClientOnly>
      <TheBag />
    </ClientOnly>
  );
}
