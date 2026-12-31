import { NonItFooter } from '@/components/non-it/NonItFooter';
import { NonItScrollReveal } from '@/components/non-it/NonItScrollReveal';

export default function NonItPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#f5f9f6] text-[#0b2a1e]">
      <NonItScrollReveal />
      <main className="flex-1">{children}</main>
      <NonItFooter />
    </div>
  );
}
