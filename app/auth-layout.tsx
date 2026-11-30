export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="relative mx-auto min-h-screen w-full max-w-sm bg-slate-100">
        {children}
      </div>
    </>
  );
}
