import { BottomNav } from '@/components/bottom-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="relative mx-auto min-h-screen w-full max-w-sm pb-24">{children}</div>
      <BottomNav />
    </>
  );
}
