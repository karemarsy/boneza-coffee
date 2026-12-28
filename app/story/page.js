import ClientOnly from '@/components/ClientOnly';
import Story from '@/components/Story';

export const metadata = { title: 'Our story' };

export default function Page() {
  return (
    <ClientOnly>
      <Story />
    </ClientOnly>
  );
}
