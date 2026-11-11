import Layout from './layout';
import { BottomNav } from '@/components/bottom-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <div className="relative mx-auto min-h-screen w-full max-w-[390px] bg-[#f4f8f5] pb-[72px] text-[#14291c]">
        {children}
      </div>
      <BottomNav />
    </Layout>
  );
}
